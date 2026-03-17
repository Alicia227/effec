import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import * as bcrypt from 'bcryptjs'

// ========== API DE CONNEXION ==========

export async function POST(request: NextRequest) {
  console.log('\n========================================')
  console.log('[LOGIN] NOUVELLE CONNEXION')
  console.log('========================================')

  try {
    const body = await request.json()
    console.log('[LOGIN] Corps reçu:', JSON.stringify(body, null, 2))

    const email = body.email?.trim().toLowerCase() || ''
    const password = body.password || ''

    console.log('[LOGIN] Email:', email)
    console.log('[LOGIN] Password fourni:', password ? `${password.length} caractères` : 'VIDE')

    // VALIDATION
    if (!email || !password) {
      console.log('[LOGIN] ERREUR: Champs manquants')
      return NextResponse.json({ 
        error: 'Email et mot de passe requis' 
      }, { status: 400 })
    }

    // TROUVER L'UTILISATEUR
    console.log('[LOGIN] Recherche utilisateur...')
    const user = await db.user.findUnique({
      where: { email }
    })

    if (!user) {
      console.log('[LOGIN] ERREUR: Utilisateur non trouvé')
      return NextResponse.json({ 
        error: 'Email ou mot de passe incorrect' 
      }, { status: 401 })
    }

    console.log('[LOGIN] Utilisateur trouvé:')
    console.log('  - ID:', user.id)
    console.log('  - Email:', user.email)
    console.log('  - Nom:', user.nom, user.prenom)
    console.log('  - Type:', user.type)
    console.log('  - Statut:', user.status)

    // VÉRIFIER LE STATUT DU COMPTE
    if (user.status === 'suspendu') {
      console.log('[LOGIN] ERREUR: Compte suspendu')
      return NextResponse.json({ 
        error: 'Votre compte a été suspendu. Contactez le formateur pour plus d\'informations.' 
      }, { status: 403 })
    }

    if (user.status === 'banni') {
      console.log('[LOGIN] ERREUR: Compte banni')
      return NextResponse.json({ 
        error: 'Ce compte a été définitivement banni de la plateforme.' 
      }, { status: 403 })
    }

    // VÉRIFIER LE MOT DE PASSE
    console.log('[LOGIN] Vérification mot de passe...')
    console.log('[LOGIN] Hash stocké:', user.password.substring(0, 30) + '...')
    
    const isValid = await bcrypt.compare(password, user.password)
    console.log('[LOGIN] Résultat bcrypt.compare:', isValid)

    if (!isValid) {
      console.log('[LOGIN] ERREUR: Mot de passe incorrect')
      return NextResponse.json({ 
        error: 'Email ou mot de passe incorrect' 
      }, { status: 401 })
    }

    console.log('[LOGIN] ===== CONNEXION RÉUSSIE =====\n')

    // Mettre à jour la dernière activité
    await db.user.update({
      where: { id: user.id },
      data: { lastActivity: new Date() }
    })

    return NextResponse.json({
      success: true,
      message: 'Connexion réussie !',
      user: {
        id: user.id,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        pays: user.pays,
        type: user.type,
        status: user.status
      }
    })

  } catch (error: any) {
    console.error('[LOGIN] ERREUR:', error)
    return NextResponse.json({ 
      error: 'Erreur serveur: ' + error.message 
    }, { status: 500 })
  }
}
