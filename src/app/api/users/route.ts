import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Supprimer un utilisateur
export async function DELETE(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId')
    const adminKey = request.nextUrl.searchParams.get('adminKey')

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

    // Supprimer d'abord les données liées
    await db.message.deleteMany({ where: { userId } })
    await db.progression.deleteMany({ where: { userId } })
    await db.userBadge.deleteMany({ where: { userId } })
    await db.user.delete({ where: { id: userId } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erreur lors de la suppression:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// Mettre à jour l'activité utilisateur
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId } = body

    await db.user.update({
      where: { id: userId },
      data: { lastActivity: new Date() }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
