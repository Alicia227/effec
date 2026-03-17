import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Mettre à jour le statut d'un utilisateur
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { adminKey, userId, action, type } = body

    // Vérification de l'admin
    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'userId requis' },
        { status: 400 }
      )
    }

    let updateData: any = {}

    switch (action) {
      case 'suspend':
        updateData = { status: 'suspendu' }
        break
      case 'activate':
        updateData = { status: 'actif' }
        break
      case 'ban':
        updateData = { status: 'banni' }
        break
      case 'changeType':
        if (!type || !['gratuit', 'payant'].includes(type)) {
          return NextResponse.json(
            { error: 'Type invalide' },
            { status: 400 }
          )
        }
        updateData = { type }
        break
      default:
        return NextResponse.json(
          { error: 'Action invalide' },
          { status: 400 }
        )
    }

    const updatedUser = await db.user.update({
      where: { id: userId },
      data: updateData
    })

    return NextResponse.json({ success: true, user: updatedUser })
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// Récupérer tous les utilisateurs avec leurs détails
export async function GET(request: NextRequest) {
  try {
    const adminKey = request.nextUrl.searchParams.get('adminKey')

    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const users = await db.user.findMany({
      select: {
        id: true,
        email: true,
        nom: true,
        prenom: true,
        pays: true,
        type: true,
        status: true,
        codeUsed: true,
        lastActivity: true,
        createdAt: true,
        _count: {
          select: {
            messages: true,
            progressions: true,
            badges: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Calculer la progression pour chaque utilisateur
    const usersWithProgress = await Promise.all(
      users.map(async (user) => {
        const completedModules = await db.progression.count({
          where: { userId: user.id, completed: true }
        })

        return {
          ...user,
          completedModules,
          messagesCount: user._count.messages,
          badgesCount: user._count.badges
        }
      })
    )

    return NextResponse.json({ users: usersWithProgress })
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
