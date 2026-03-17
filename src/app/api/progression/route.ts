import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Mettre à jour la progression
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, moduleCode, progress, completed } = body

    const progression = await db.progression.upsert({
      where: {
        userId_moduleCode: {
          userId,
          moduleCode
        }
      },
      update: {
        progress,
        completed
      },
      create: {
        userId,
        moduleCode,
        progress,
        completed
      }
    })

    // Vérifier si l'utilisateur mérite un badge
    await checkAndAwardBadges(userId)

    return NextResponse.json({ success: true, progression })
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la progression:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour' },
      { status: 500 }
    )
  }
}

// Récupérer la progression d'un utilisateur
export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId requis' },
        { status: 400 }
      )
    }

    const progressions = await db.progression.findMany({
      where: { userId }
    })

    const badges = await db.userBadge.findMany({
      where: { userId }
    })

    return NextResponse.json({ progressions, badges })
  } catch (error) {
    console.error('Erreur lors de la récupération de la progression:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

async function checkAndAwardBadges(userId: string) {
  const progressions = await db.progression.findMany({
    where: { userId }
  })

  const completedCount = progressions.filter(p => p.completed).length
  const totalCount = progressions.length
  const averageProgress = progressions.reduce((acc, p) => acc + p.progress, 0) / totalCount

  const badgesToAward: { code: string; name: string }[] = []

  // Badge premier module
  if (completedCount >= 1) {
    badgesToAward.push({ code: 'first_module', name: 'Premier Pas SIG' })
  }

  // Badge 25% complété
  if (completedCount >= Math.ceil(totalCount * 0.25)) {
    badgesToAward.push({ code: 'quarter', name: 'Apprenti Cartographe' })
  }

  // Badge 50% complété
  if (completedCount >= Math.ceil(totalCount * 0.5)) {
    badgesToAward.push({ code: 'half', name: 'Explorateur SIG' })
  }

  // Badge 75% complété
  if (completedCount >= Math.ceil(totalCount * 0.75)) {
    badgesToAward.push({ code: 'three_quarter', name: 'Expert QGIS' })
  }

  // Badge 100% complété
  if (completedCount === totalCount) {
    badgesToAward.push({ code: 'complete', name: 'Maître SIG' })
  }

  // Attribuer les badges
  for (const badge of badgesToAward) {
    await db.userBadge.upsert({
      where: {
        userId_badgeCode: {
          userId,
          badgeCode: badge.code
        }
      },
      update: {},
      create: {
        userId,
        badgeCode: badge.code,
        badgeName: badge.name
      }
    })
  }
}
