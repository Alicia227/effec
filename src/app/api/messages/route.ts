import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Envoyer un message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, content, sender, adminKey } = body

    // Si c'est l'admin qui envoie, vérifier la clé
    if (sender === 'admin' && adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const message = await db.message.create({
      data: {
        userId,
        content,
        sender
      }
    })

    return NextResponse.json({ success: true, message })
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error)
    return NextResponse.json(
      { error: 'Erreur lors de l\'envoi du message' },
      { status: 500 }
    )
  }
}

// Récupérer les messages d'un utilisateur
export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId')
    const adminKey = request.nextUrl.searchParams.get('adminKey')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId requis' },
        { status: 400 }
      )
    }

    const messages = await db.message.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' }
    })

    // Marquer comme lus si c'est l'utilisateur qui consulte
    if (!adminKey) {
      await db.message.updateMany({
        where: { userId, sender: 'admin', read: false },
        data: { read: true }
      })
    }

    return NextResponse.json({ messages })
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
