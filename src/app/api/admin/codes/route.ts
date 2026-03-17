import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Récupérer tous les codes avec détails
export async function GET(request: NextRequest) {
  try {
    const adminKey = request.nextUrl.searchParams.get('adminKey')

    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const codes = await db.accessCode.findMany({
      orderBy: { createdAt: 'desc' }
    })

    // Récupérer les utilisateurs qui ont utilisé les codes
    const usedByUsers = await db.user.findMany({
      where: {
        codeUsed: { not: null }
      },
      select: { id: true, nom: true, prenom: true, email: true, codeUsed: true }
    })

    // Créer un map code -> user
    const codeToUser: Record<string, any> = {}
    usedByUsers.forEach(user => {
      if (user.codeUsed) {
        codeToUser[user.codeUsed] = user
      }
    })

    // Mapper pour inclure les infos de l'utilisateur
    const codesWithUser = codes.map(code => {
      const user = codeToUser[code.code]
      return {
        id: code.id,
        code: code.code,
        used: code.used,
        usedBy: code.usedBy,
        usedAt: code.usedAt,
        createdAt: code.createdAt,
        user: user ? {
          nom: user.nom,
          prenom: user.prenom,
          email: user.email
        } : null
      }
    })

    // Stats
    const total = codes.length
    const used = codes.filter(c => c.used).length
    const available = total - used

    return NextResponse.json({
      codes: codesWithUser,
      stats: { total, used, available }
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des codes:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
