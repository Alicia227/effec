import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Récupérer tous les messages groupés par utilisateur
export async function GET(request: NextRequest) {
  try {
    const adminKey = request.nextUrl.searchParams.get('adminKey')
    const userId = request.nextUrl.searchParams.get('userId')

    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    // Si un userId est spécifié, récupérer les messages de cet utilisateur
    if (userId) {
      const messages = await db.message.findMany({
        where: { userId },
        orderBy: { createdAt: 'asc' },
        include: {
          user: {
            select: { id: true, nom: true, prenom: true, email: true }
          }
        }
      })

      return NextResponse.json({ messages })
    }

    // Sinon, récupérer tous les messages groupés par utilisateur
    const messages = await db.message.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, nom: true, prenom: true, email: true, status: true }
        }
      }
    })

    // Grouper par utilisateur
    const conversations: Record<string, {
      user: any,
      messages: any[],
      unreadCount: number,
      lastMessage: any
    }> = {}

    messages.forEach(msg => {
      const uid = msg.userId
      if (!conversations[uid]) {
        conversations[uid] = {
          user: msg.user,
          messages: [],
          unreadCount: 0,
          lastMessage: null
        }
      }
      conversations[uid].messages.push(msg)
      if (msg.sender === 'user' && !msg.read) {
        conversations[uid].unreadCount++
      }
      if (!conversations[uid].lastMessage || new Date(msg.createdAt) > new Date(conversations[uid].lastMessage.createdAt)) {
        conversations[uid].lastMessage = msg
      }
    })

    // Trier par dernier message
    const sortedConversations = Object.values(conversations).sort((a, b) => {
      if (!a.lastMessage || !b.lastMessage) return 0
      return new Date(b.lastMessage.createdAt).getTime() - new Date(a.lastMessage.createdAt).getTime()
    })

    return NextResponse.json({ conversations: sortedConversations })
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// Répondre à un message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { adminKey, userId, content } = body

    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    if (!userId || !content?.trim()) {
      return NextResponse.json(
        { error: 'userId et content requis' },
        { status: 400 }
      )
    }

    // Créer le message de réponse
    const message = await db.message.create({
      data: {
        userId,
        content: content.trim(),
        sender: 'admin',
        read: false,
        replied: true
      }
    })

    // Marquer tous les messages de l'utilisateur comme répondus
    await db.message.updateMany({
      where: { userId, sender: 'user', replied: false },
      data: { replied: true }
    })

    return NextResponse.json({ success: true, message })
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
