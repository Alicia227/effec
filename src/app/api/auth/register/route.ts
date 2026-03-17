import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import * as bcrypt from 'bcryptjs'

// ========== API D'INSCRIPTION ==========
// Accepte les inscriptions pour formation gratuite ET payante

export async function POST(request: NextRequest) {
  console.log('\n========================================')
  console.log('[REGISTER] NOUVELLE INSCRIPTION')
  console.log('========================================')

  try {
    const body = await request.json()
    console.log('[REGISTER] Corps reçu:', JSON.stringify(body, null, 2))

    // Extraire les données
    const nom = body.nom?.trim() || ''
    const prenom = body.prenom?.trim() || ''
    const email = body.email?.trim().toLowerCase() || ''
    const pays = body.pays?.trim() || 'Bénin'
    const password = body.password || ''
    const type = body.type || 'gratuit'
    const code = body.code?.trim().toUpperCase() || null

    console.log('[REGISTER] Données extraites:')
    console.log('  - nom:', nom)
    console.log('  - prenom:', prenom)
    console.log('  - email:', email)
    console.log('  - pays:', pays)
    console.log('  - type:', type)
    console.log('  - code:', code)

    // VALIDATION
    if (!nom) {
      return NextResponse.json({ error: 'Le nom est requis' }, { status: 400 })
    }
    if (!prenom) {
      return NextResponse.json({ error: 'Le prénom est requis' }, { status: 400 })
    }
    if (!email) {
      return NextResponse.json({ error: 'L\'email est requis' }, { status: 400 })
    }
    if (!password) {
      return NextResponse.json({ error: 'Le mot de passe est requis' }, { status: 400 })
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Le mot de passe doit avoir au moins 6 caractères' }, { status: 400 })
    }

    // Vérifier si l'email existe déjà
    console.log('[REGISTER] Vérification email existant...')
    const existingUser = await db.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      console.log('[REGISTER] Email déjà utilisé')
      return NextResponse.json({ 
        error: 'Cet email est déjà utilisé. Veuillez vous connecter.' 
      }, { status: 400 })
    }

    // Pour formation payante, vérifier le code
    let codeUsed = null
    if (type === 'payant') {
      if (!code) {
        return NextResponse.json({ 
          error: 'Code d\'accès requis pour la formation Premium' 
        }, { status: 400 })
      }

      console.log('[REGISTER] Vérification code:', code)
      const accessCode = await db.accessCode.findUnique({
        where: { code }
      })

      if (!accessCode) {
        return NextResponse.json({ error: 'Code invalide' }, { status: 400 })
      }
      if (accessCode.used) {
        return NextResponse.json({ error: 'Ce code a déjà été utilisé' }, { status: 400 })
      }

      // Marquer le code comme utilisé
      await db.accessCode.update({
        where: { code },
        data: { 
          used: true, 
          usedBy: email, 
          usedAt: new Date() 
        }
      })
      codeUsed = code
      console.log('[REGISTER] Code validé')
    }

    // HASHER LE MOT DE PASSE
    console.log('[REGISTER] Hashage du mot de passe...')
    const hashedPassword = await bcrypt.hash(password, 10)
    console.log('[REGISTER] Hash créé:', hashedPassword.substring(0, 30) + '...')

    // CRÉER L'UTILISATEUR
    console.log('[REGISTER] Création utilisateur...')
    const user = await db.user.create({
      data: {
        email,
        nom,
        prenom,
        pays,
        password: hashedPassword,
        type,
        codeUsed
      }
    })
    console.log('[REGISTER] Utilisateur créé, ID:', user.id)

    // CRÉER LES PROGRESSIONS
    const modules = type === 'payant' ? getModulesPayants() : getModulesGratuits()
    for (const moduleCode of modules) {
      await db.progression.create({
        data: {
          userId: user.id,
          moduleCode,
          completed: false,
          progress: 0
        }
      })
    }
    console.log('[REGISTER] Progressions créées:', modules.length)

    console.log('[REGISTER] ===== SUCCÈS =====\n')

    return NextResponse.json({
      success: true,
      message: 'Inscription réussie !',
      user: {
        id: user.id,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        pays: user.pays,
        type: user.type
      }
    })

  } catch (error: any) {
    console.error('[REGISTER] ERREUR:', error)
    
    if (error.code === 'P2002') {
      return NextResponse.json({ 
        error: 'Cet email est déjà utilisé' 
      }, { status: 400 })
    }
    
    return NextResponse.json({ 
      error: 'Erreur serveur: ' + error.message 
    }, { status: 500 })
  }
}

function getModulesGratuits(): string[] {
  return [
    'intro-sig-qgis', 'installation-config', 'navigation-interface', 'types-donnees',
    'importer-couches', 'creation-shapefiles', 'saisie-attributs', 'symbologie',
    'projections-coord', 'mesurer-distances', 'carte-base', 'navigation-zoom',
    'exporter-carte', 'mini-projet', 'resume-pratiques'
  ]
}

function getModulesPayants(): string[] {
  return [
    'org-projet-pro', 'coord-avancees', 'qualite-donnees', 'erreurs-topologiques',
    'base-donnees-spatiale', 'jointures', 'import-export', 'wms-wfs',
    'images-satellites', 'pretraitement', 'indices-spectraux', 'classification',
    'evaluation-precision', 'analyse-spatiale', 'analyse-multicritere',
    'proximite-accessibilite', 'automatisation', 'hydrologie',
    'occupation-sol', 'mise-page-pro'
  ]
}
