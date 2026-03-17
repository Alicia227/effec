import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Générer des codes d'accès
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { count, adminKey } = body

    // Vérification simple de l'admin (à améliorer avec une vraie auth)
    if (adminKey !== 'SIG_ADMIN_2026') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const codes = []
    for (let i = 0; i < count; i++) {
      const code = generateCode()
      await db.accessCode.create({
        data: { code }
      })
      codes.push(code)
    }

    return NextResponse.json({ success: true, codes })
  } catch (error) {
    console.error('Erreur lors de la génération des codes:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la génération des codes' },
      { status: 500 }
    )
  }
}

// Lister les codes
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

    return NextResponse.json({ codes })
  } catch (error) {
    console.error('Erreur lors de la récupération des codes:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// Vérifier un code
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { code } = body

    const accessCode = await db.accessCode.findUnique({
      where: { code }
    })

    if (!accessCode) {
      return NextResponse.json({ valid: false, message: 'Code invalide' })
    }

    if (accessCode.used) {
      return NextResponse.json({ valid: false, message: 'Code déjà utilisé' })
    }

    return NextResponse.json({ valid: true })
  } catch (error) {
    console.error('Erreur lors de la vérification du code:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

function generateCode(): string {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const digits = '0123456789'
  
  let code = ''
  // 4 chiffres
  for (let i = 0; i < 4; i++) {
    code += digits[Math.floor(Math.random() * digits.length)]
  }
  // 5 lettres
  for (let i = 0; i < 5; i++) {
    code += letters[Math.floor(Math.random() * letters.length)]
  }
  
  return code
}
