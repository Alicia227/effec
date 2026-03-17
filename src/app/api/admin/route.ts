import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Connexion admin
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { serialNumber, password } = body

    const admin = await db.admin.findUnique({
      where: { serialNumber }
    })

    if (!admin || admin.password !== password) {
      return NextResponse.json(
        { error: 'Identifiants incorrects' },
        { status: 401 }
      )
    }

    return NextResponse.json({ success: true, adminId: admin.id })
  } catch (error) {
    console.error('Erreur lors de la connexion admin:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// Statistiques du tableau de bord
export async function GET(request: NextRequest) {
  try {
    const adminKey = request.nextUrl.searchParams.get('adminKey')

    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const totalUsers = await db.user.count()
    const freeUsers = await db.user.count({ where: { type: 'gratuit' } })
    const paidUsers = await db.user.count({ where: { type: 'payant' } })
    
    // Utilisateurs actifs (activité dans les 5 dernières minutes)
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000)
    const activeUsers = await db.user.count({
      where: {
        lastActivity: { gte: fiveMinutesAgo },
        status: 'actif'
      }
    })
    
    // Utilisateurs par statut
    const activeCount = await db.user.count({ where: { status: 'actif' } })
    const suspendedCount = await db.user.count({ where: { status: 'suspendu' } })
    const bannedCount = await db.user.count({ where: { status: 'banni' } })

    const totalCodes = await db.accessCode.count()
    const usedCodes = await db.accessCode.count({ where: { used: true } })
    const availableCodes = totalCodes - usedCodes

    const totalMessages = await db.message.count()
    const unreadMessages = await db.message.count({
      where: { sender: 'user', read: false }
    })

    const completedModules = await db.progression.count({
      where: { completed: true }
    })

    const users = await db.user.findMany({
      select: {
        id: true,
        email: true,
        nom: true,
        prenom: true,
        pays: true,
        type: true,
        status: true,
        lastActivity: true,
        createdAt: true,
        _count: {
          select: {
            progressions: { where: { completed: true } },
            badges: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    const messages = await db.message.findMany({
      where: { sender: 'user' },
      include: {
        user: {
          select: { nom: true, prenom: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    return NextResponse.json({
      stats: {
        totalUsers,
        freeUsers,
        paidUsers,
        activeUsers,
        activeCount,
        suspendedCount,
        bannedCount,
        totalCodes,
        usedCodes,
        availableCodes,
        totalMessages,
        unreadMessages,
        completedModules
      },
      users,
      messages
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des stats:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// Créer un admin initial
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { setupKey } = body

    if (setupKey !== 'INITIAL_SETUP_SIG_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const serialNumber = 'SIG' + Date.now().toString(36).toUpperCase()
    const password = Math.random().toString(36).substring(2, 10).toUpperCase()

    const admin = await db.admin.create({
      data: {
        serialNumber,
        password
      }
    })

    return NextResponse.json({
      success: true,
      credentials: {
        serialNumber: admin.serialNumber,
        password: admin.password
      }
    })
  } catch (error) {
    console.error('Erreur lors de la création de l\'admin:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
