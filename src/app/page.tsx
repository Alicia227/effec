'use client'

import { useState, useEffect, Suspense, useRef } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Map, MapPin, Layers, Navigation, Database, Globe, MessageCircle, 
  User, LogOut, ChevronLeft, ChevronRight, Award, BookOpen, 
  CheckCircle, Clock, TrendingUp, Users, Key, Mail, Phone,
  GraduationCap, Target, BarChart3, Settings, Shield, Eye,
  Leaf, Building, Droplets, Image, Zap, Mountain, Linkedin,
  Lock, Play, Pause, Star, Trophy, Medal, Send, X, Search,
  Filter, FileCheck, Clock4, Sparkles, Rocket, Heart, Flame,
  Crown, Ban, RefreshCw, Download, Copy, MoreVertical, AlertCircle,
  MessageSquare, UserCheck, UserX, CircleDot, Activity, Trash2
} from 'lucide-react'
import { toast } from 'sonner'
import { freeModules, paidModules, type Module } from '@/lib/modules-data'

// Types
type Page = 'accueil' | 'choix' | 'inscription' | 'modules' | 'module-detail' | 'admin' | 'admin-login'

interface UserType {
  id: string
  email: string
  nom: string
  prenom: string
  pays: string
  type: 'gratuit' | 'payant'
  status?: 'actif' | 'suspendu' | 'banni'
}

interface MessageType {
  id: string
  content: string
  sender: 'user' | 'admin'
  createdAt: string
  read: boolean
}

interface ProgressDataType {
  moduleCode: string
  progress: number
  completed: boolean
  completedAt?: string
}

interface BadgeDataType {
  badgeCode: string
  badgeName: string
  earnedAt: string
}

// Icon mapping
const iconMap: Record<string, any> = {
  Map, MapPin, Layers, Navigation, Database, Globe, Settings, Shield, Eye,
  Target, BarChart3, CheckCircle, Image, Zap, Leaf, Droplets, Mountain
}

// Get icon component by name
const getIconComponent = (iconName: string) => {
  return iconMap[iconName] || Map
}

// Pays africains
const africanCountries = [
  'Bénin', 'Burkina Faso', 'Burundi', 'Cameroun', 'Cap-Vert', 'République Centrafricaine',
  'Comores', 'Congo (Brazzaville)', 'Congo (RDC)', 'Côte d\'Ivoire', 'Djibouti', 'Érythrée',
  'Éthiopie', 'Gabon', 'Gambie', 'Ghana', 'Guinée', 'Guinée-Bissau', 'Guinée Équatoriale',
  'Kenya', 'Lesotho', 'Liberia', 'Madagascar', 'Malawi', 'Mali', 'Mauritanie', 'Maurice',
  'Mozambique', 'Namibie', 'Niger', 'Nigeria', 'Ouganda', 'Rwanda', 'Sao Tomé-et-Principe',
  'Sénégal', 'Seychelles', 'Sierra Leone', 'Somalie', 'Soudan', 'Soudan du Sud', 'Eswatini',
  'Tanzanie', 'Tchad', 'Togo', 'Tunisie', 'Zambie', 'Zimbabwe', 'Maroc', 'Algérie', 'Égypte',
  'Libye', 'Soudan'
]

// Composant principal
function SIGPlatformContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const chatEndRef = useRef<HTMLDivElement>(null)
  
  // États
  const [currentPage, setCurrentPage] = useState<Page>('accueil')
  const [user, setUser] = useState<UserType | null>(null)
  const [formationType, setFormationType] = useState<'gratuit' | 'payant' | null>(null)
  const [messages, setMessages] = useState<MessageType[]>([])
  const [progressions, setProgressions] = useState<ProgressDataType[]>([])
  const [badges, setBadges] = useState<BadgeDataType[]>([])
  const [currentModuleCode, setCurrentModuleCode] = useState<string | null>(null)
  const [showChat, setShowChat] = useState(false)
  const [adminStats, setAdminStats] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'free' | 'premium' | 'completed'>('all')
  const [trainingTime, setTrainingTime] = useState(0) // in seconds
  
  // Chat states
  const [newMessage, setNewMessage] = useState('')
  const [isSendingMessage, setIsSendingMessage] = useState(false)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  
  // Form states
  const [formData, setFormData] = useState({
    nom: '', prenom: '', email: '', pays: 'Bénin', password: '', confirmPassword: '', code: ''
  })
  const [isLogin, setIsLogin] = useState(false)
  const [error, setError] = useState('')
  
  // Admin login states
  const [adminCredentials, setAdminCredentials] = useState({ serialNumber: '', password: '' })
  const [adminError, setAdminError] = useState('')
  const [newCodesCount, setNewCodesCount] = useState(10)
  const [generatedCodes, setGeneratedCodes] = useState<string[]>([])
  
  // Admin extended states
  const [adminActiveTab, setAdminActiveTab] = useState('overview')
  const [adminUsers, setAdminUsers] = useState<any[]>([])
  const [adminCodes, setAdminCodes] = useState<any[]>([])
  const [adminConversations, setAdminConversations] = useState<any[]>([])
  const [adminSelectedUser, setAdminSelectedUser] = useState<any>(null)
  const [adminUserMessages, setAdminUserMessages] = useState<MessageType[]>([])
  const [adminNewMessage, setAdminNewMessage] = useState('')
  const [adminSearchQuery, setAdminSearchQuery] = useState('')
  const [adminFilterStatus, setAdminFilterStatus] = useState<'all' | 'actif' | 'suspendu' | 'banni'>('all')
  const [adminFilterType, setAdminFilterType] = useState<'all' | 'gratuit' | 'payant'>('all')
  const [adminCodeSearch, setAdminCodeSearch] = useState('')
  const [adminIsLoading, setAdminIsLoading] = useState(false)
  const [adminRefreshing, setAdminRefreshing] = useState(false)
  
  // Get all modules
  const allModules = [...freeModules, ...paidModules]
  
  // Get accessible modules based on user type
  const accessibleModules = user?.type === 'payant' 
    ? allModules 
    : freeModules
  
  // Get current module for detail view
  const currentModule = currentModuleCode 
    ? allModules.find(m => m.code === currentModuleCode) 
    : null
  
  // Navigation avec URL
  const navigateToPage = (page: Page, moduleCode?: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', page)
    if (page === 'module-detail' && moduleCode) {
      params.set('module', moduleCode)
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
    setCurrentPage(page)
  }
  
  // Charger la page depuis l'URL
  useEffect(() => {
    const pageFromUrl = searchParams.get('page') as Page
    const moduleFromUrl = searchParams.get('module')
    
    if (moduleFromUrl) {
      setCurrentModuleCode(moduleFromUrl)
    }
    
    if (pageFromUrl && ['accueil', 'choix', 'inscription', 'modules', 'module-detail', 'admin', 'admin-login'].includes(pageFromUrl)) {
      setCurrentPage(pageFromUrl)
    }
  }, [searchParams])
  
  // Charger utilisateur depuis localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const savedUser = localStorage.getItem('sig_user')
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)
      }
      
      const savedProgress = localStorage.getItem('sig_progress')
      if (savedProgress) {
        setProgressions(JSON.parse(savedProgress))
      }
      
      const savedBadges = localStorage.getItem('sig_badges')
      if (savedBadges) {
        setBadges(JSON.parse(savedBadges))
      }
      
      const savedTime = localStorage.getItem('sig_training_time')
      if (savedTime) {
        setTrainingTime(parseInt(savedTime))
      }
    } catch (err) {
      console.error('Erreur localStorage:', err)
    }
  }, [])
  
  // Training time counter
  useEffect(() => {
    if (!user || currentPage === 'accueil' || currentPage === 'choix' || currentPage === 'inscription') return
    
    const interval = setInterval(() => {
      setTrainingTime(prev => {
        const newTime = prev + 1
        localStorage.setItem('sig_training_time', newTime.toString())
        return newTime
      })
    }, 1000)
    
    return () => clearInterval(interval)
  }, [user, currentPage])
  
  // Load messages when user is logged in and chat is open
  useEffect(() => {
    if (user && showChat) {
      loadMessages()
    }
  }, [user, showChat])
  
  // Load admin data when on admin page
  useEffect(() => {
    if (currentPage === 'admin') {
      loadAdminUsers()
      loadAdminCodes()
      loadAdminConversations()
    }
  }, [currentPage])
  
  // Scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])
  
  // Load messages from API
  const loadMessages = async () => {
    if (!user) return
    setIsLoadingMessages(true)
    try {
      const res = await fetch(`/api/messages?userId=${user.id}`)
      const data = await res.json()
      if (res.ok) {
        setMessages(data.messages || [])
      }
    } catch (err) {
      console.error('Erreur chargement messages:', err)
    } finally {
      setIsLoadingMessages(false)
    }
  }
  
  // Save progress to localStorage
  const saveProgress = (newProgress: ProgressDataType[]) => {
    setProgressions(newProgress)
    localStorage.setItem('sig_progress', JSON.stringify(newProgress))
  }
  
  // Save badges to localStorage
  const saveBadges = (newBadges: BadgeDataType[]) => {
    setBadges(newBadges)
    localStorage.setItem('sig_badges', JSON.stringify(newBadges))
  }
  
  // Mark module as completed
  const markModuleComplete = (moduleCode: string) => {
    const existingProgress = progressions.find(p => p.moduleCode === moduleCode)
    
    if (existingProgress?.completed) {
      toast.info('Ce module est déjà terminé')
      return
    }
    
    const newProgress: ProgressDataType[] = [
      ...progressions.filter(p => p.moduleCode !== moduleCode),
      {
        moduleCode,
        progress: 100,
        completed: true,
        completedAt: new Date().toISOString()
      }
    ]
    
    saveProgress(newProgress)
    
    // Check for badges
    checkAndAwardBadges(newProgress)
    
    toast.success('Module terminé ! 🎉')
  }
  
  // Check and award badges
  const checkAndAwardBadges = (currentProgress: ProgressDataType[]) => {
    const completedModules = currentProgress.filter(p => p.completed)
    const completedFreeModules = completedModules.filter(p => 
      freeModules.some(m => m.code === p.moduleCode)
    )
    const completedPaidModules = completedModules.filter(p => 
      paidModules.some(m => m.code === p.moduleCode)
    )
    
    const newBadges: BadgeDataType[] = [...badges]
    
    // First module badge
    if (completedModules.length === 1 && !badges.find(b => b.badgeCode === 'first-step')) {
      newBadges.push({
        badgeCode: 'first-step',
        badgeName: 'Premier Pas',
        earnedAt: new Date().toISOString()
      })
    }
    
    // 5 modules badge
    if (completedModules.length >= 5 && !badges.find(b => b.badgeCode === 'explorer')) {
      newBadges.push({
        badgeCode: 'explorer',
        badgeName: 'Explorateur SIG',
        earnedAt: new Date().toISOString()
      })
    }
    
    // All free modules badge
    if (completedFreeModules.length === freeModules.length && !badges.find(b => b.badgeCode === 'master-free')) {
      newBadges.push({
        badgeCode: 'master-free',
        badgeName: 'Maître QGIS Débutant',
        earnedAt: new Date().toISOString()
      })
      toast.success('🏆 Badge débloqué : Maître QGIS Débutant !')
    }
    
    // All modules badge (premium)
    if (completedModules.length === allModules.length && !badges.find(b => b.badgeCode === 'grand-master')) {
      newBadges.push({
        badgeCode: 'grand-master',
        badgeName: 'Grand Maître SIG',
        earnedAt: new Date().toISOString()
      })
      toast.success('🏆 Badge légendaire : Grand Maître SIG !')
    }
    
    if (newBadges.length > badges.length) {
      saveBadges(newBadges)
    }
  }
  
  // Calculate overall progress
  const calculateOverallProgress = () => {
    if (!user) return 0
    const totalModules = accessibleModules.length
    const completedModules = progressions.filter(p => 
      p.completed && accessibleModules.some(m => m.code === p.moduleCode)
    ).length
    return totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0
  }
  
  // Get progress for a module
  const getModuleProgress = (moduleCode: string) => {
    return progressions.find(p => p.moduleCode === moduleCode)
  }
  
  // Filter modules
  const getFilteredModules = () => {
    let filtered = accessibleModules
    
    if (activeFilter === 'free') {
      filtered = filtered.filter(m => !m.isPremium)
    } else if (activeFilter === 'premium') {
      filtered = filtered.filter(m => m.isPremium)
    } else if (activeFilter === 'completed') {
      filtered = filtered.filter(m => getModuleProgress(m.code)?.completed)
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(m => 
        m.title.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query)
      )
    }
    
    return filtered
  }
  
  // Format time
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}h ${minutes}min`
    }
    return `${minutes}min ${secs}s`
  }
  
  // Calculate total duration
  const calculateTotalDuration = () => {
    const totalMinutes = accessibleModules.reduce((acc, m) => {
      const duration = parseInt(m.duration.replace(/\D/g, '')) || 0
      return acc + duration
    }, 0)
    
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return `${hours}h ${minutes}min`
  }
  
  // Déconnexion
  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sig_user')
      localStorage.removeItem('sig_progress')
      localStorage.removeItem('sig_badges')
      localStorage.removeItem('sig_training_time')
    }
    setUser(null)
    setMessages([])
    setProgressions([])
    setBadges([])
    navigateToPage('accueil')
    toast.success('Déconnexion réussie')
  }
  
  // Authentification
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    
    try {
      if (isLogin) {
        // CONNEXION
        if (!formData.email || !formData.password) {
          setError('Email et mot de passe requis')
          setIsLoading(false)
          return
        }
        
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            email: formData.email.trim().toLowerCase(), 
            password: formData.password 
          })
        })
        
        const data = await response.json()
        
        if (!response.ok) {
          setError(data.error || 'Erreur de connexion')
          setIsLoading(false)
          return
        }
        
        localStorage.setItem('sig_user', JSON.stringify(data.user))
        setUser(data.user)
        navigateToPage('modules')
        toast.success('Bienvenue ' + data.user.prenom + ' !')
        
      } else {
        // INSCRIPTION
        if (!formData.nom?.trim()) {
          setError('Le nom est requis')
          setIsLoading(false)
          return
        }
        if (!formData.prenom?.trim()) {
          setError('Le prénom est requis')
          setIsLoading(false)
          return
        }
        if (!formData.email?.trim()) {
          setError('L\'email est requis')
          setIsLoading(false)
          return
        }
        if (!formData.password) {
          setError('Le mot de passe est requis')
          setIsLoading(false)
          return
        }
        if (formData.password.length < 6) {
          setError('Le mot de passe doit avoir au moins 6 caractères')
          setIsLoading(false)
          return
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Les mots de passe ne correspondent pas')
          setIsLoading(false)
          return
        }
        
        const payload = {
          nom: formData.nom.trim(),
          prenom: formData.prenom.trim(),
          email: formData.email.trim().toLowerCase(),
          pays: formData.pays || 'Bénin',
          password: formData.password,
          type: formationType || 'gratuit',
          code: formationType === 'payant' ? formData.code.trim().toUpperCase() : null
        }
        
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
        
        const data = await response.json()
        
        if (!response.ok) {
          setError(data.error || 'Erreur lors de l\'inscription')
          setIsLoading(false)
          return
        }
        
        localStorage.setItem('sig_user', JSON.stringify(data.user))
        setUser(data.user)
        navigateToPage('modules')
        toast.success('Inscription réussie ! Bienvenue ' + data.user.prenom + ' !')
      }
    } catch (err) {
      console.error('Erreur auth:', err)
      setError('Erreur de connexion réseau')
    } finally {
      setIsLoading(false)
    }
  }
  
  // Admin login
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAdminError('')
    setIsLoading(true)
    
    try {
      console.log('Tentative de connexion admin avec:', adminCredentials.serialNumber)
      
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serialNumber: adminCredentials.serialNumber.trim().toUpperCase(),
          password: adminCredentials.password.trim()
        })
      })
      
      const data = await res.json()
      console.log('Réponse API admin:', data)
      
      if (!res.ok) {
        setAdminError(data.error || 'Identifiants incorrects')
        setIsLoading(false)
        return
      }
      
      // Charger les stats
      const statsRes = await fetch(`/api/admin?adminKey=SIG_ADMIN_2026`)
      const statsData = await statsRes.json()
      setAdminStats(statsData)
      
      toast.success('Connexion réussie !')
      navigateToPage('admin')
    } catch (err) {
      console.error('Erreur connexion admin:', err)
      setAdminError('Erreur de connexion au serveur')
    } finally {
      setIsLoading(false)
    }
  }
  
  // Générer des codes
  const generateCodes = async () => {
    try {
      const res = await fetch('/api/codes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: newCodesCount, adminKey: 'SIG_ADMIN_2026' })
      })
      const data = await res.json()
      setGeneratedCodes(data.codes || [])
      const statsRes = await fetch(`/api/admin?adminKey=SIG_ADMIN_2026`)
      setAdminStats(await statsRes.json())
    } catch (err) {
      toast.error('Erreur génération codes')
    }
  }
  
  // Supprimer utilisateur
  const deleteUser = async (userId: string) => {
    if (!confirm('Supprimer cet utilisateur ?')) return
    try {
      await fetch(`/api/users?userId=${userId}&adminKey=SIG_ADMIN_2026`, { method: 'DELETE' })
      const statsRes = await fetch(`/api/admin?adminKey=SIG_ADMIN_2026`)
      setAdminStats(await statsRes.json())
      toast.success('Utilisateur supprimé')
    } catch (err) {
      toast.error('Erreur suppression')
    }
  }
  
  // Admin: Charger les utilisateurs détaillés
  const loadAdminUsers = async () => {
    try {
      const res = await fetch('/api/admin/users?adminKey=SIG_ADMIN_2026')
      const data = await res.json()
      if (res.ok) {
        setAdminUsers(data.users || [])
      }
    } catch (err) {
      console.error('Erreur chargement utilisateurs:', err)
    }
  }
  
  // Admin: Charger les codes
  const loadAdminCodes = async () => {
    try {
      const res = await fetch('/api/admin/codes?adminKey=SIG_ADMIN_2026')
      const data = await res.json()
      if (res.ok) {
        setAdminCodes(data.codes || [])
      }
    } catch (err) {
      console.error('Erreur chargement codes:', err)
    }
  }
  
  // Admin: Charger les conversations
  const loadAdminConversations = async () => {
    try {
      const res = await fetch('/api/admin/messages?adminKey=SIG_ADMIN_2026')
      const data = await res.json()
      if (res.ok) {
        setAdminConversations(data.conversations || [])
      }
    } catch (err) {
      console.error('Erreur chargement conversations:', err)
    }
  }
  
  // Admin: Charger les messages d'un utilisateur
  const loadAdminUserMessages = async (userId: string) => {
    try {
      const res = await fetch(`/api/admin/messages?adminKey=SIG_ADMIN_2026&userId=${userId}`)
      const data = await res.json()
      if (res.ok) {
        setAdminUserMessages(data.messages || [])
      }
    } catch (err) {
      console.error('Erreur chargement messages:', err)
    }
  }
  
  // Admin: Envoyer un message à un utilisateur
  const sendAdminMessage = async () => {
    if (!adminNewMessage.trim() || !adminSelectedUser) return
    try {
      const res = await fetch('/api/admin/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminKey: 'SIG_ADMIN_2026',
          userId: adminSelectedUser.id,
          content: adminNewMessage.trim()
        })
      })
      if (res.ok) {
        setAdminNewMessage('')
        await loadAdminUserMessages(adminSelectedUser.id)
        await loadAdminConversations()
        toast.success('Message envoyé')
      }
    } catch (err) {
      toast.error('Erreur envoi message')
    }
  }
  
  // Admin: Changer le statut d'un utilisateur
  const updateUserStatus = async (userId: string, action: 'suspend' | 'activate' | 'ban') => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminKey: 'SIG_ADMIN_2026',
          userId,
          action
        })
      })
      if (res.ok) {
        await loadAdminUsers()
        await refreshAdminStats()
        toast.success('Statut mis à jour')
      }
    } catch (err) {
      toast.error('Erreur mise à jour')
    }
  }
  
  // Admin: Changer le type d'un utilisateur
  const updateUserType = async (userId: string, type: 'gratuit' | 'payant') => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminKey: 'SIG_ADMIN_2026',
          userId,
          action: 'changeType',
          type
        })
      })
      if (res.ok) {
        await loadAdminUsers()
        await refreshAdminStats()
        toast.success('Type mis à jour')
      }
    } catch (err) {
      toast.error('Erreur mise à jour')
    }
  }
  
  // Admin: Rafraîchir toutes les données
  const refreshAdminData = async () => {
    setAdminRefreshing(true)
    try {
      await Promise.all([
        refreshAdminStats(),
        loadAdminUsers(),
        loadAdminCodes(),
        loadAdminConversations()
      ])
    } finally {
      setAdminRefreshing(false)
    }
  }
  
  // Admin: Rafraîchir les stats seulement
  const refreshAdminStats = async () => {
    try {
      const res = await fetch(`/api/admin?adminKey=SIG_ADMIN_2026`)
      setAdminStats(await res.json())
    } catch (err) {
      console.error('Erreur refresh stats:', err)
    }
  }
  
  // Admin: Exporter les utilisateurs en CSV
  const exportUsersCSV = () => {
    const filteredUsers = getFilteredAdminUsers()
    const headers = ['Nom', 'Prénom', 'Email', 'Pays', 'Type', 'Statut', 'Modules terminés', 'Badges', 'Date inscription']
    const rows = filteredUsers.map(u => [
      u.nom,
      u.prenom,
      u.email,
      u.pays,
      u.type,
      u.status,
      u._count?.progressions || u.completedModules || 0,
      u._count?.badges || u.badgesCount || 0,
      new Date(u.createdAt).toLocaleDateString('fr-FR')
    ])
    
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `sig_academy_users_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
    toast.success('Export réussi')
  }
  
  // Admin: Filtrer les utilisateurs
  const getFilteredAdminUsers = () => {
    let filtered = adminUsers
    
    if (adminFilterStatus !== 'all') {
      filtered = filtered.filter(u => u.status === adminFilterStatus)
    }
    
    if (adminFilterType !== 'all') {
      filtered = filtered.filter(u => u.type === adminFilterType)
    }
    
    if (adminSearchQuery.trim()) {
      const query = adminSearchQuery.toLowerCase()
      filtered = filtered.filter(u => 
        u.nom?.toLowerCase().includes(query) ||
        u.prenom?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query) ||
        u.pays?.toLowerCase().includes(query)
      )
    }
    
    return filtered
  }
  
  // Admin: Filtrer les codes
  const getFilteredAdminCodes = () => {
    if (!adminCodeSearch.trim()) return adminCodes
    const query = adminCodeSearch.toLowerCase()
    return adminCodes.filter(c => 
      c.code?.toLowerCase().includes(query) ||
      c.user?.nom?.toLowerCase().includes(query) ||
      c.user?.prenom?.toLowerCase().includes(query)
    )
  }
  
  // Admin: Copier un code
  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success('Code copié !')
  }
  
  // Send message
  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user || isSendingMessage) return
    
    setIsSendingMessage(true)
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, content: newMessage.trim() })
      })
      
      if (res.ok) {
        setNewMessage('')
        await loadMessages()
        toast.success('Message envoyé')
      }
    } catch (err) {
      toast.error('Erreur envoi message')
    } finally {
      setIsSendingMessage(false)
    }
  }
  
  // Navigate to module detail
  const openModuleDetail = (moduleCode: string) => {
    const foundModule = allModules.find(m => m.code === moduleCode)
    if (foundModule?.isPremium && user?.type !== 'payant') {
      toast.error('Ce module nécessite un compte Premium')
      return
    }
    setCurrentModuleCode(moduleCode)
    navigateToPage('module-detail', moduleCode)
  }
  
  // Navigate between modules
  const navigateModule = (direction: 'prev' | 'next') => {
    if (!currentModuleCode) return
    
    const currentIndex = accessibleModules.findIndex(m => m.code === currentModuleCode)
    if (currentIndex === -1) return
    
    const newIndex = direction === 'prev' ? currentIndex - 1 : currentIndex + 1
    
    if (newIndex >= 0 && newIndex < accessibleModules.length) {
      const newModuleCode = accessibleModules[newIndex].code
      setCurrentModuleCode(newModuleCode)
      navigateToPage('module-detail', newModuleCode)
    }
  }
  
  // === RENDU DES PAGES ===
  
  // Page d'accueil
  const renderAccueil = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 relative overflow-hidden">
      {/* Fond animé avec particules */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Orbes lumineux animés */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
      </div>
      
      {/* Contenu principal - 3 éléments centrés */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center flex flex-col items-center justify-center gap-6 sm:gap-8">
          
          {/* 1. Badge */}
          <div className="animate-fade-in" style={{ animation: 'fadeInDown 1s ease-out' }}>
            <span className="px-5 py-2 text-xs sm:text-sm font-medium tracking-widest uppercase bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-full text-emerald-300">
              Formation Professionnelle en Ligne
            </span>
          </div>
          
          {/* 2. Titre SIG ACADEMY */}
          <h1 
            className="relative text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter"
            style={{ 
              fontFamily: "'Segoe UI', 'SF Pro Display', -apple-system, sans-serif",
              animation: 'titleFloat 3s ease-in-out infinite'
            }}
          >
            {/* Effet de lueur derrière */}
            <span className="absolute inset-0 blur-3xl opacity-50 bg-gradient-to-r from-emerald-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
              SIG ACADEMY
            </span>
            
            {/* Texte principal avec animation de dégradé */}
            <span className="relative bg-gradient-to-r from-emerald-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent animate-gradient-x" style={{ backgroundSize: '200% auto' }}>
              SIG
            </span>
            <span className="relative text-white mx-2" style={{ animation: 'glow 2s ease-in-out infinite alternate' }}>
              ACADEMY
            </span>
          </h1>
          
          {/* 3. Sous-titre */}
          <p 
            className="text-slate-400 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed"
            style={{ 
              fontFamily: "'Candara', 'Segoe UI', sans-serif",
              animation: 'fadeInUp 1s ease-out 0.5s both'
            }}
          >
            Maîtrisez les <span className="text-emerald-400 font-semibold">Systèmes d'Information Géographique</span> avec QGIS
          </p>
          
        </div>
      </div>
      
      {/* Bouton commencer en bas à droite */}
      <div className="fixed bottom-6 right-6 z-40" style={{ animation: 'fadeInUp 1s ease-out 1s both' }}>
        <button
          onClick={() => navigateToPage('choix')}
          className="group relative flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-medium rounded-full shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/40"
        >
          <span>Commencer</span>
          <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-30 blur-md transition-opacity" />
        </button>
      </div>
      
      {/* Bouton admin - petit point en haut à droite */}
      <button
        className="fixed top-3 right-3 w-3 h-3 bg-emerald-500/40 hover:bg-emerald-500 rounded-full opacity-60 hover:opacity-100 transition-all z-50"
        onClick={() => navigateToPage('admin-login')}
        title="Accès administrateur"
      />
      
      {/* CSS animations */}
      <style jsx global>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes titleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes glow {
          from { text-shadow: 0 0 20px rgba(16,185,129, 0.3), 0 0 40px rgba(6, 182, 212, 0.2); }
          to { text-shadow: 0 0 30px rgba(16,185,129, 0.5), 0 0 60px rgba(6, 182, 212, 0.4), 0 0 80px rgba(20, 184, 166, 0.3); }
        }
        
        @keyframes gradient-x {
          0% { background-position: 0% center; }
          50% { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
        
        .animate-gradient-x {
          animation: gradient-x 4s ease infinite;
          background: linear-gradient(90deg, #6ee7b7, #a5f3fc, #5eead4, #6ee7b7);
          background-size: 300% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  )
  
  // Page de choix
  const renderChoix = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <button 
          className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          onClick={() => navigateToPage('accueil')}
        >
          <ChevronLeft className="w-4 h-4" />
          <span style={{ fontFamily: "'Candara', sans-serif" }}>Retour à l'accueil</span>
        </button>
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
            Choisissez votre <span className="text-emerald-400">formation</span>
          </h1>
          <p className="text-slate-400" style={{ fontFamily: "'Candara', sans-serif" }}>
            Sélectionnez le programme adapté à vos objectifs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Formation Gratuite */}
          <Card className="bg-slate-800/90 border-emerald-500/20 hover:border-emerald-400/50 transition-all">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-emerald-400" />
              </div>
              <CardTitle className="text-xl text-white">Formation <span className="text-emerald-400">Gratuite</span></CardTitle>
              <CardDescription>Parfait pour débuter avec QGIS</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-3 bg-emerald-500/10 rounded-xl">
                <span className="text-3xl font-bold text-white">15</span>
                <span className="text-emerald-400 ml-2">modules</span>
              </div>
              <ul className="space-y-2">
                {['Introduction au SIG et QGIS', 'Navigation et interface', 'Création de cartes simples'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button 
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 py-5"
                onClick={() => { 
                  setFormationType('gratuit')
                  setFormData({...formData, email: '', password: '', confirmPassword: ''})
                  setError('')
                  setIsLogin(false)
                  navigateToPage('inscription')
                }}
              >
                Commencer gratuitement
              </Button>
            </CardContent>
          </Card>
          
          {/* Formation Premium */}
          <Card className="bg-slate-800/90 border-blue-500/20 hover:border-blue-400/50 transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-blue-500 to-purple-500 text-white text-xs px-3 py-1 rounded-bl-lg font-medium">
              Premium
            </div>
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-400" />
              </div>
              <CardTitle className="text-xl text-white">Formation <span className="text-blue-400">Premium</span></CardTitle>
              <CardDescription>Devenez expert en SIG</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-3 bg-blue-500/10 rounded-xl">
                <span className="text-3xl font-bold text-white">5 000</span>
                <span className="text-blue-400 ml-1">FCFA</span>
                <div className="text-slate-500 text-xs mt-1">35 modules complets inclus</div>
              </div>
              <ul className="space-y-2">
                {['Télédétection et images satellites', 'Analyse spatiale avancée', 'Support prioritaire'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 py-5"
                onClick={() => { 
                  setFormationType('payant')
                  setFormData({...formData, email: '', password: '', confirmPassword: '', code: ''})
                  setError('')
                  setIsLogin(false)
                  navigateToPage('inscription')
                }}
              >
                Accéder à la formation
              </Button>
              <p className="text-xs text-center text-slate-500">
                Contactez le formateur pour obtenir votre code
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* Section Formateur */}
        <div className="mt-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Votre <span className="text-emerald-400">Formateur</span></h2>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
          </div>
          
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/50 overflow-hidden shadow-xl">
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row">
                {/* Photo du formateur - Layout amélioré */}
                <div className="lg:w-2/5 relative">
                  {/* Image avec overlay décoratif */}
                  <div className="relative h-64 sm:h-72 lg:h-full min-h-[300px]">
                    {/* Background gradient decoration */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-transparent to-blue-600/20 z-10"></div>
                    
                    {/* Image principale */}
                    <img 
                      src="/formateur.jpg" 
                      alt="Géraud Finangnon AIDOFI - Formateur SIG"
                      className="w-full h-full object-cover object-top"
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-slate-900/30 lg:to-slate-900 z-20"></div>
                    
                    {/* Cadre décoratif */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 z-30"></div>
                    
                    {/* Nom overlay sur mobile */}
                    <div className="absolute bottom-4 left-4 right-4 z-30 lg:hidden">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full border-2 border-emerald-400 overflow-hidden shadow-lg">
                          <img 
                            src="/formateur.jpg" 
                            alt=""
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">Géraud Finangnon AIDOFI</h3>
                          <p className="text-emerald-400 text-xs">Spécialiste SIG & Télédétection</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Bio et informations */}
                <div className="lg:w-3/5 p-6 sm:p-8">
                  {/* Header desktop */}
                  <div className="hidden lg:block mb-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">Géraud Finangnon AIDOFI</h3>
                        <p className="text-emerald-400">Spécialiste SIG & Télédétection</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">QGIS Expert</Badge>
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/30">ArcGIS</Badge>
                      <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">PostGIS</Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Spécialiste en Systèmes d'Information Géographique (SIG), je suis expert en cartographie numérique, télédétection et analyse spatiale avancée. Je maîtrise QGIS, ArcGIS Desktop etc.. pour le traitement d'images satellitaires (Landsat, Sentinel), la production de cartes thématiques et la modélisation 2D/3D.
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Mes compétences couvrent l'analyse et la classification de l'occupation du sol, le calcul d'indices spectraux (NDVI, NDBI, MNDWI), l'analyse hydrologique et des bassins versants, ainsi que la gestion de géodatabases. J'intègre également l'intelligence artificielle dans mes workflows pour l'extraction automatisée de données, la classification d'images et l'analyse prédictive des dynamiques spatiales, afin de produire des solutions géomatiques fiables, innovantes et orientées décision.
                    </p>
                    
                    {/* Compétences clés */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-5">
                      {[
                        { icon: Map, label: 'Cartographie', color: 'emerald' },
                        { icon: Globe, label: 'Télédétection', color: 'blue' },
                        { icon: BarChart3, label: 'Analyse spatiale', color: 'purple' },
                        { icon: Database, label: 'Géodatabases', color: 'cyan' },
                        { icon: Zap, label: 'Classification IA', color: 'orange' },
                        { icon: Droplets, label: 'Hydrologie', color: 'teal' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-700/40 px-3 py-2.5 rounded-lg border border-slate-600/30 hover:border-emerald-500/30 transition-colors">
                          <item.icon className={`w-4 h-4 text-${item.color}-400`} />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Contacts */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-5 border-t border-slate-700/50 mt-5">
                      <a 
                        href="https://wa.me/22944255427" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-green-500/10 hover:bg-green-500/20 px-3 py-2 rounded-lg text-green-400 hover:text-green-300 transition-all text-sm border border-green-500/20"
                      >
                        <Phone className="w-4 h-4" />
                        <span>+229 44 25 54 27</span>
                      </a>
                      <a 
                        href="mailto:geraudadf@gmail.com" 
                        className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 px-3 py-2 rounded-lg text-red-400 hover:text-red-300 transition-all text-sm border border-red-500/20"
                      >
                        <Mail className="w-4 h-4" />
                        <span>geraudadf@gmail.com</span>
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/géraud-finangnon-aïdofi-a074953aa" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 px-3 py-2 rounded-lg text-blue-400 hover:text-blue-300 transition-all text-sm border border-blue-500/20"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
  
  // Page d'inscription
  const renderInscription = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="max-w-md mx-auto">
        <button 
          className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          onClick={() => navigateToPage('choix')}
        >
          <ChevronLeft className="w-4 h-4" />
          <span style={{ fontFamily: "'Candara', sans-serif" }}>Retour aux formations</span>
        </button>
        
        <Card className={`bg-slate-800/90 ${formationType === 'payant' ? 'border-blue-500/20' : 'border-emerald-500/20'}`}>
          <CardHeader className="text-center">
            <div className={`w-16 h-16 ${formationType === 'payant' ? 'bg-blue-500/20' : 'bg-emerald-500/20'} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
              <User className={`w-8 h-8 ${formationType === 'payant' ? 'text-blue-400' : 'text-emerald-400'}`} />
            </div>
            <CardTitle className="text-xl text-white">
              {isLogin ? 'Connexion' : 'Inscription'}
            </CardTitle>
            <Badge className={`${formationType === 'payant' ? 'bg-blue-500/20 text-blue-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
              Formation {formationType === 'payant' ? 'Premium' : 'Gratuite'}
            </Badge>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-slate-300">Nom</Label>
                      <Input 
                        value={formData.nom} 
                        onChange={(e) => setFormData({...formData, nom: e.target.value})} 
                        required
                        className="bg-slate-700/50 border-slate-600 text-white"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <Label className="text-slate-300">Prénom</Label>
                      <Input 
                        value={formData.prenom} 
                        onChange={(e) => setFormData({...formData, prenom: e.target.value})} 
                        required
                        className="bg-slate-700/50 border-slate-600 text-white"
                        placeholder="Votre prénom"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-slate-300">Pays</Label>
                    <select 
                      className="w-full p-2.5 bg-slate-700/50 border border-slate-600 rounded-md text-white"
                      value={formData.pays} 
                      onChange={(e) => setFormData({...formData, pays: e.target.value})}
                    >
                      {africanCountries.map(country => (
                        <option key={country} value={country} className="bg-slate-800">{country}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              
              <div>
                <Label className="text-slate-300">Email</Label>
                <Input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  required
                  className="bg-slate-700/50 border-slate-600 text-white"
                  placeholder="votre@email.com"
                />
              </div>
              
              <div>
                <Label className="text-slate-300">Mot de passe</Label>
                <Input 
                  type="password" 
                  value={formData.password} 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                  required
                  minLength={6}
                  className="bg-slate-700/50 border-slate-600 text-white"
                  placeholder="••••••••"
                />
              </div>
              
              {!isLogin && (
                <>
                  <div>
                    <Label className="text-slate-300">Confirmer mot de passe</Label>
                    <Input 
                      type="password" 
                      value={formData.confirmPassword} 
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
                      required
                      className="bg-slate-700/50 border-slate-600 text-white"
                      placeholder="••••••••"
                    />
                  </div>
                  {formationType === 'payant' && (
                    <div>
                      <Label className="text-slate-300">Code d'accès Premium</Label>
                      <Input 
                        value={formData.code} 
                        onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})} 
                        placeholder="Ex: XXXXXXXX" 
                        className="bg-slate-700/50 border-slate-600 text-white uppercase tracking-wider font-mono" 
                        required 
                      />
                      <p className="text-xs text-slate-500 mt-1">
                        Contactez le formateur pour obtenir ce code • <span className="text-blue-400">5 000 FCFA</span>
                      </p>
                    </div>
                  )}
                </>
              )}
              
              {error && (
                <div className="bg-red-500/10 border border-red-400/30 text-red-300 p-3 rounded-lg text-sm">
                  {error}
                </div>
              )}
              
              <Button 
                type="submit" 
                className={`w-full py-5 ${formationType === 'payant' 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600' 
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600'}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Chargement...
                  </span>
                ) : isLogin ? (
                  'Se connecter'
                ) : (
                  'Créer mon compte'
                )}
              </Button>
              
              <div className="text-center pt-2">
                <button 
                  type="button" 
                  className={`text-sm hover:underline ${formationType === 'payant' ? 'text-blue-400' : 'text-emerald-400'}`}
                  onClick={() => { setIsLogin(!isLogin); setError(''); }}
                >
                  {isLogin ? "Pas encore de compte ? S'inscrire" : 'Déjà un compte ? Se connecter'}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
        
        <div className="mt-6 text-center">
          <p className="text-slate-500 text-xs">Besoin d'aide ? Contactez le formateur</p>
          <div className="flex items-center justify-center gap-3 mt-2">
            <a href="https://wa.me/22944255427" className="text-green-400 hover:text-green-300 text-xs flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>+229 44 25 54 27</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )

  // Page d'aperçu des modules (nouveau design)
  const renderModulesOverview = () => {
    const filteredModules = getFilteredModules()
    const overallProgress = calculateOverallProgress()
    const completedCount = progressions.filter(p => p.completed && accessibleModules.some(m => m.code === p.moduleCode)).length
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
        </div>
        
        {/* Header */}
        <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <Map className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">SIG Academy</span>
                </div>
                {user?.type === 'payant' && (
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-4">
                {/* Timer */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700">
                  <Clock4 className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-slate-300 font-mono">{formatTime(trainingTime)}</span>
                </div>
                
                {/* User info */}
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm text-white font-medium">{user?.prenom} {user?.nom}</p>
                    <p className="text-xs text-slate-400">{user?.email}</p>
                  </div>
                  <Avatar className="w-9 h-9 border-2 border-emerald-500/50">
                    <AvatarFallback className="bg-emerald-500/20 text-emerald-400">
                      {user?.prenom?.[0]}{user?.nom?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={handleLogout}
                    className="text-slate-400 hover:text-white hover:bg-slate-800"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </header>
        
        <main className="relative z-10 max-w-7xl mx-auto px-4 py-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{accessibleModules.length}</p>
                    <p className="text-xs text-slate-400">Modules</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500/20 rounded-lg">
                    <Clock className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{calculateTotalDuration()}</p>
                    <p className="text-xs text-slate-400">Durée totale</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{completedCount}</p>
                    <p className="text-xs text-slate-400">Terminés</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <Trophy className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{badges.length}</p>
                    <p className="text-xs text-slate-400">Badges</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Progress Section */}
          <Card className="bg-gradient-to-r from-slate-800/80 to-slate-800/50 border-slate-700/50 mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                    Votre progression
                  </h3>
                  <p className="text-sm text-slate-400">
                    {completedCount} sur {accessibleModules.length} modules terminés
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-emerald-400">{overallProgress}%</span>
                  {overallProgress === 100 && (
                    <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white animate-pulse">
                      <Award className="w-3 h-3 mr-1" />
                      Certificat disponible
                    </Badge>
                  )}
                </div>
              </div>
              <Progress value={overallProgress} className="h-3 bg-slate-700" />
            </CardContent>
          </Card>
          
          {/* Search and Filters */}
          <div className="flex flex-col gap-3 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Rechercher un module..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 h-10"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
              {[
                { key: 'all', label: 'Tous' },
                { key: 'free', label: 'Gratuits' },
                { key: 'premium', label: 'Premium' },
                { key: 'completed', label: 'Terminés' }
              ].map(filter => (
                <Button
                  key={filter.key}
                  variant={activeFilter === filter.key ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveFilter(filter.key as typeof activeFilter)}
                  className={`whitespace-nowrap flex-shrink-0 ${activeFilter === filter.key 
                    ? 'bg-emerald-600 hover:bg-emerald-500' 
                    : 'border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800'}`}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Badges Section */}
          {badges.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Medal className="w-5 h-5 text-yellow-400" />
                Badges obtenus
              </h3>
              <div className="flex flex-wrap gap-3">
                {badges.map(badge => (
                  <div 
                    key={badge.badgeCode}
                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg"
                  >
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-yellow-300 font-medium">{badge.badgeName}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Modules Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredModules.map((module, index) => {
              const IconComponent = getIconComponent(module.icon)
              const progress = getModuleProgress(module.code)
              const isLocked = module.isPremium && user?.type !== 'payant'
              
              return (
                <Card 
                  key={module.code}
                  className={`group relative bg-slate-800/50 border-slate-700/50 hover:border-slate-600 transition-all duration-300 cursor-pointer overflow-hidden ${
                    isLocked ? 'opacity-75' : 'hover:shadow-lg hover:shadow-emerald-500/10'
                  }`}
                  onClick={() => !isLocked && openModuleDetail(module.code)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Completion indicator */}
                  {progress?.completed && (
                    <div className="absolute top-2 right-2 z-10">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                  
                  {/* Premium badge */}
                  {module.isPremium && (
                    <div className="absolute top-2 left-2 z-10">
                      <Badge className={`text-xs ${isLocked ? 'bg-slate-600' : 'bg-gradient-to-r from-blue-500 to-purple-500'} text-white`}>
                        <Lock className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="pb-2">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${
                      module.isPremium 
                        ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20' 
                        : 'bg-emerald-500/20'
                    }`}>
                      <IconComponent className={`w-6 h-6 ${module.isPremium ? 'text-blue-400' : 'text-emerald-400'}`} />
                    </div>
                    <CardTitle className="text-base text-white group-hover:text-emerald-400 transition-colors">
                      {module.title}
                    </CardTitle>
                    <CardDescription className="text-slate-400 text-sm line-clamp-2">
                      {module.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {module.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {module.sections?.length || 0} sections
                      </span>
                    </div>
                    
                    {/* Progress bar */}
                    {progress && !progress.completed && progress.progress > 0 && (
                      <div className="mb-2">
                        <Progress value={progress.progress} className="h-1.5 bg-slate-700" />
                        <p className="text-xs text-slate-500 mt-1">{progress.progress}% complété</p>
                      </div>
                    )}
                    
                    <Button 
                      className={`w-full ${module.isPremium && !isLocked
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500'
                        : isLocked 
                          ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                          : 'bg-emerald-600 hover:bg-emerald-500'
                      }`}
                      size="sm"
                    >
                      {isLocked ? (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          Débloquer
                        </>
                      ) : progress?.completed ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Terminé
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          {progress?.progress ? 'Continuer' : 'Commencer'}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          
          {filteredModules.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Aucun module trouvé</p>
            </div>
          )}
          
          {/* Certificate Section */}
          {overallProgress === 100 && (
            <Card className="mt-8 bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border-emerald-500/30">
              <CardContent className="p-6 text-center">
                <Award className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Félicitations ! 🎉</h3>
                <p className="text-slate-300 mb-4">
                  Vous avez terminé tous les modules disponibles !
                </p>
                <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500">
                  <FileCheck className="w-4 h-4 mr-2" />
                  Obtenir mon certificat
                </Button>
              </CardContent>
            </Card>
          )}
        </main>
        
        {/* Chat Button */}
        <button
          onClick={() => setShowChat(!showChat)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-full shadow-lg shadow-emerald-500/25 flex items-center justify-center transition-all hover:scale-110"
        >
          {showChat ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          ) : (
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          )}
        </button>
        
        {/* Chat Panel */}
        {showChat && (
          <Card className="fixed inset-x-4 bottom-20 sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-96 z-50 bg-slate-900 border-slate-700 shadow-2xl max-h-[70vh] sm:max-h-[500px] flex flex-col">
            <CardHeader className="pb-3 border-b border-slate-700 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src="/formateur.jpg" 
                    alt="Géraud Finangnon"
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500/50"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
                </div>
                <div>
                  <CardTitle className="text-base text-white">Géraud Finangnon</CardTitle>
                  <p className="text-xs text-emerald-400">Formateur SIG • En ligne</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Messages */}
              <ScrollArea className="h-72 p-4">
                {isLoadingMessages ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-6 h-6 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="text-slate-400 text-sm">Aucun message</p>
                    <p className="text-slate-500 text-xs">Commencez la conversation</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg) => (
                      <div 
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] px-3 py-2 rounded-lg ${
                          msg.sender === 'user' 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-slate-800 text-slate-200'
                        }`}>
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-xs mt-1 ${
                            msg.sender === 'user' ? 'text-emerald-200' : 'text-slate-500'
                          }`}>
                            {new Date(msg.createdAt).toLocaleDateString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>
                )}
              </ScrollArea>
              
              {/* Input */}
              <div className="p-3 border-t border-slate-700">
                <div className="flex gap-2">
                  <Input
                    placeholder="Votre message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || isSendingMessage}
                    className="bg-emerald-600 hover:bg-emerald-500"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }
  
  // Page de détail d'un module
  const renderModuleDetail = () => {
    if (!currentModule) {
      return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
          <p className="text-slate-400">Module non trouvé</p>
        </div>
      )
    }
    
    const IconComponent = getIconComponent(currentModule.icon)
    const progress = getModuleProgress(currentModule.code)
    const moduleIndex = accessibleModules.findIndex(m => m.code === currentModule.code)
    const hasPrev = moduleIndex > 0
    const hasNext = moduleIndex < accessibleModules.length - 1
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3">
            <div className="flex items-center justify-between">
              <button 
                onClick={() => navigateToPage('modules')}
                className="flex items-center gap-1 sm:gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Retour aux modules</span>
                <span className="sm:hidden">Retour</span>
              </button>
              
              <div className="flex items-center gap-2 sm:gap-3">
                {progress?.completed && (
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    <span className="hidden sm:inline">Terminé</span>
                    <CheckCircle className="w-3 h-3 sm:hidden" />
                  </Badge>
                )}
                {currentModule.isPremium && (
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </header>
        
        <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
          {/* Module Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-4">
              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                currentModule.isPremium 
                  ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20' 
                  : 'bg-emerald-500/20'
              }`}>
                <IconComponent className={`w-7 h-7 sm:w-8 sm:h-8 ${currentModule.isPremium ? 'text-blue-400' : 'text-emerald-400'}`} />
              </div>
              <div className="flex-1">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                  {currentModule.title}
                </h1>
                <p className="text-slate-400 text-sm sm:text-base">{currentModule.description}</p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-xs sm:text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    {currentModule.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
                    {currentModule.sections?.length || 0} sections
                  </span>
                </div>
              </div>
            </div>
            
            {/* Progress bar */}
            {progress && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Progression</span>
                  <span className="text-sm text-emerald-400">{progress.progress}%</span>
                </div>
                <Progress value={progress.progress} className="h-2 bg-slate-700" />
              </div>
            )}
          </div>
          
          {/* Sections */}
          <div className="space-y-6 mb-8">
            {currentModule.sections?.map((section, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm font-bold">
                      {index + 1}
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {section.content && (
                    <p className="text-slate-300 whitespace-pre-line leading-relaxed">
                      {section.content}
                    </p>
                  )}
                  {section.items && section.items.length > 0 && (
                    <ul className="space-y-2 mt-4">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300">
                          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Tutorial */}
          {currentModule.tutorial && currentModule.tutorial.length > 0 && (
            <Card className="bg-slate-800/50 border-slate-700/50 mb-6">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-cyan-400" />
                  Tutoriel étape par étape
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {currentModule.tutorial.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-sm font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-slate-300">{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          )}
          
          {/* Important Points */}
          {currentModule.important && currentModule.important.length > 0 && (
            <Card className="bg-amber-900/20 border-amber-500/30 mb-6">
              <CardHeader>
                <CardTitle className="text-lg text-amber-400 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Points importants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {currentModule.important.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-amber-100/80">
                      <Star className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
          
          {/* Errors to Avoid */}
          {currentModule.errors && currentModule.errors.length > 0 && (
            <Card className="bg-red-900/20 border-red-500/30 mb-6">
              <CardHeader>
                <CardTitle className="text-lg text-red-400 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Erreurs à éviter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {currentModule.errors.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-red-100/80">
                      <X className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
          
          {/* Quiz */}
          {currentModule.quiz && currentModule.quiz.length > 0 && (
            <Card className="bg-purple-900/20 border-purple-500/30 mb-6">
              <CardHeader>
                <CardTitle className="text-lg text-purple-400 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Quiz
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {currentModule.quiz.map((q, i) => (
                  <div key={i} className="space-y-3">
                    <p className="text-white font-medium">{i + 1}. {q.question}</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((option, j) => (
                        <button
                          key={j}
                          className="px-4 py-2 text-left text-sm rounded-lg border border-slate-600 hover:border-purple-500 hover:bg-purple-500/10 text-slate-300 hover:text-white transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
          
          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between py-6 border-t border-slate-800">
            <div className="flex gap-3">
              <Button
                variant="outline"
                disabled={!hasPrev}
                onClick={() => navigateModule('prev')}
                className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Précédent
              </Button>
              <Button
                variant="outline"
                disabled={!hasNext}
                onClick={() => navigateModule('next')}
                className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800"
              >
                Suivant
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            <Button
              onClick={() => markModuleComplete(currentModule.code)}
              className={`${progress?.completed 
                ? 'bg-slate-600 hover:bg-slate-500' 
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500'
              }`}
            >
              {progress?.completed ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Module terminé
                </>
              ) : (
                <>
                  <Award className="w-4 h-4 mr-2" />
                  Marquer comme terminé
                </>
              )}
            </Button>
          </div>
        </main>
        
        {/* Chat Button */}
        <button
          onClick={() => setShowChat(!showChat)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-full shadow-lg shadow-emerald-500/25 flex items-center justify-center transition-all hover:scale-110"
        >
          {showChat ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          ) : (
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          )}
        </button>
        
        {/* Chat Panel */}
        {showChat && (
          <Card className="fixed inset-x-4 bottom-20 sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-96 z-50 bg-slate-900 border-slate-700 shadow-2xl max-h-[70vh] sm:max-h-[500px] flex flex-col">
            <CardHeader className="pb-3 border-b border-slate-700 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src="/formateur.jpg" 
                    alt="Géraud Finangnon"
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500/50"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
                </div>
                <div>
                  <CardTitle className="text-base text-white">Géraud Finangnon</CardTitle>
                  <p className="text-xs text-emerald-400">Formateur SIG • En ligne</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-72 p-4">
                {isLoadingMessages ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-6 h-6 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="text-slate-400 text-sm">Aucun message</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((msg) => (
                      <div 
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] px-3 py-2 rounded-lg ${
                          msg.sender === 'user' 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-slate-800 text-slate-200'
                        }`}>
                          <p className="text-sm">{msg.content}</p>
                          <p className={`text-xs mt-1 ${
                            msg.sender === 'user' ? 'text-emerald-200' : 'text-slate-500'
                          }`}>
                            {new Date(msg.createdAt).toLocaleDateString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>
                )}
              </ScrollArea>
              
              <div className="p-3 border-t border-slate-700">
                <div className="flex gap-2">
                  <Input
                    placeholder="Votre message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || isSendingMessage}
                    className="bg-emerald-600 hover:bg-emerald-500"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }
  
  // Page admin login
  const renderAdminLogin = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Header Badge */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">Espace Réservé au Formateur</span>
          </div>
        </div>

        <Card className="bg-slate-900/80 backdrop-blur-xl border-slate-700/50 shadow-2xl shadow-emerald-500/5 overflow-hidden">
          {/* Top gradient line */}
          <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500"></div>
          
          <CardHeader className="text-center pt-8 pb-4">
            {/* Trainer Photo */}
            <div className="relative mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-lg opacity-30 scale-110"></div>
              <img 
                src="/formateur.jpg" 
                alt="Géraud Finangnon"
                className="relative w-24 h-24 rounded-full object-cover border-4 border-slate-800 shadow-xl"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-slate-900">
                <Lock className="w-4 h-4 text-white" />
              </div>
            </div>

            <CardTitle className="text-2xl font-bold text-white mb-1">
              Géraud Finangnon
            </CardTitle>
            <p className="text-emerald-400 font-medium text-sm mb-1">Formateur SIG & QGIS</p>
            <CardDescription className="text-slate-400">
              Accès sécurisé au panneau d'administration
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8">
            {/* Info Box */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-slate-300 text-sm font-medium">Connexion Professionnelle</p>
                  <p className="text-slate-500 text-xs mt-1">
                    Cet espace est exclusivement réservé au formateur pour gérer les utilisateurs, les codes d'accès et les messages.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-slate-300 text-sm font-medium flex items-center gap-2">
                  <Key className="w-4 h-4 text-slate-400" />
                  Numéro de série
                </Label>
                <Input 
                  value={adminCredentials.serialNumber}
                  onChange={(e) => setAdminCredentials({...adminCredentials, serialNumber: e.target.value})}
                  className="bg-slate-800/50 border-slate-600/50 text-white placeholder:text-slate-500 h-12 rounded-xl focus:border-emerald-500/50 focus:ring-emerald-500/20"
                  placeholder="Ex: SIGABC123XYZ"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-slate-300 text-sm font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-400" />
                  Mot de passe
                </Label>
                <Input 
                  type="password"
                  value={adminCredentials.password}
                  onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})}
                  className="bg-slate-800/50 border-slate-600/50 text-white placeholder:text-slate-500 h-12 rounded-xl focus:border-emerald-500/50 focus:ring-emerald-500/20"
                  placeholder="Entrez votre mot de passe"
                  required
                />
              </div>

              {adminError && (
                <div className="bg-red-500/10 border border-red-400/20 text-red-300 p-4 rounded-xl text-sm flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <X className="w-4 h-4" />
                  </div>
                  <span>{adminError}</span>
                </div>
              )}

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium rounded-xl shadow-lg shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Connexion en cours...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Accéder au panneau
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button 
                className="text-sm text-slate-500 hover:text-slate-400 transition-colors flex items-center gap-2 mx-auto"
                onClick={() => navigateToPage('accueil')}
              >
                <ChevronLeft className="w-4 h-4" />
                Retour à l'accueil
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Footer text */}
        <p className="text-center text-slate-600 text-xs mt-6">
          SIG ACADEMY © 2025 - Plateforme de formation QGIS
        </p>
      </div>
    </div>
  )
  
  // Page admin - Interface complète
  const renderAdmin = () => {
    const filteredUsers = getFilteredAdminUsers()
    const filteredCodes = getFilteredAdminCodes()
    const stats = adminStats?.stats || adminStats || {}
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-white">SIG ACADEMY</h1>
                    <p className="text-xs text-emerald-400">Panneau de Contrôle</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={refreshAdminData}
                  disabled={adminRefreshing}
                  className="border-slate-700 text-slate-300 hover:text-white"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${adminRefreshing ? 'animate-spin' : ''}`} />
                  Rafraîchir
                </Button>
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={() => navigateToPage('accueil')}
                  className="border-slate-700 text-slate-300 hover:text-white"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Quitter
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-500/20 rounded-xl">
                    <Users className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.totalUsers || 0}</p>
                    <p className="text-xs text-slate-400">Total apprenants</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-green-500/20 rounded-xl relative">
                    <Activity className="w-5 h-5 text-green-400" />
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.activeUsers || 0}</p>
                    <p className="text-xs text-slate-400">Actifs maintenant</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-red-500/20 rounded-xl relative">
                    <Mail className="w-5 h-5 text-red-400" />
                    {stats.unreadMessages > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                        {stats.unreadMessages}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.unreadMessages || 0}</p>
                    <p className="text-xs text-slate-400">Messages non lus</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-yellow-500/20 rounded-xl">
                    <Key className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.availableCodes || 0}<span className="text-sm text-slate-500">/200</span></p>
                    <p className="text-xs text-slate-400">Codes disponibles</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs value={adminActiveTab} onValueChange={setAdminActiveTab} className="space-y-6">
            <TabsList className="bg-slate-800/50 border border-slate-700/50 p-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Users className="w-4 h-4 mr-2" />
                Apprenants
              </TabsTrigger>
              <TabsTrigger value="codes" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Key className="w-4 h-4 mr-2" />
                Codes
              </TabsTrigger>
              <TabsTrigger value="messages" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white relative">
                <MessageCircle className="w-4 h-4 mr-2" />
                Messages
                {stats.unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                    {stats.unreadMessages}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            {/* Tab: Apprenants */}
            <TabsContent value="overview" className="space-y-4">
              {/* Search & Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Rechercher un apprenant..."
                    value={adminSearchQuery}
                    onChange={(e) => setAdminSearchQuery(e.target.value)}
                    className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                  />
                </div>
                <div className="flex gap-2">
                  <select 
                    value={adminFilterStatus}
                    onChange={(e) => setAdminFilterStatus(e.target.value as any)}
                    className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-md text-sm text-white"
                  >
                    <option value="all">Tous statuts</option>
                    <option value="actif">Actifs</option>
                    <option value="suspendu">Suspendus</option>
                    <option value="banni">Bannis</option>
                  </select>
                  <select 
                    value={adminFilterType}
                    onChange={(e) => setAdminFilterType(e.target.value as any)}
                    className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-md text-sm text-white"
                  >
                    <option value="all">Tous types</option>
                    <option value="gratuit">Gratuits</option>
                    <option value="payant">Premium</option>
                  </select>
                  <Button 
                    variant="outline"
                    size="icon"
                    onClick={exportUsersCSV}
                    className="border-slate-700 text-slate-300 hover:text-white"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Users Table */}
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-0">
                  <ScrollArea className="max-h-[600px]">
                    <table className="w-full">
                      <thead className="sticky top-0 bg-slate-800 border-b border-slate-700">
                        <tr>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium">Apprenant</th>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium hidden md:table-cell">Email</th>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium hidden lg:table-cell">Pays</th>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium">Type</th>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium">Statut</th>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium hidden lg:table-cell">Progression</th>
                          <th className="text-left p-4 text-xs text-slate-400 font-medium hidden xl:table-cell">Dernière activité</th>
                          <th className="text-right p-4 text-xs text-slate-400 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map((u) => {
                          const isActive = u.lastActivity && new Date(Date.now() - 5 * 60 * 1000) < new Date(u.lastActivity)
                          const progress = u._count?.progressions ? Math.round((u._count.progressions / 35) * 100) : 0
                          
                          return (
                            <tr key={u.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <div className="relative">
                                    <Avatar className="w-9 h-9 border-2 border-slate-600">
                                      <AvatarFallback className={`text-sm ${u.type === 'payant' ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                        {u.prenom?.[0]}{u.nom?.[0]}
                                      </AvatarFallback>
                                    </Avatar>
                                    {isActive && u.status === 'actif' && (
                                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-800" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-white">{u.prenom} {u.nom}</p>
                                    <p className="text-xs text-slate-500 md:hidden">{u.email}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 text-sm text-slate-400 hidden md:table-cell">{u.email}</td>
                              <td className="p-4 text-sm text-slate-400 hidden lg:table-cell">{u.pays}</td>
                              <td className="p-4">
                                <Badge className={`${u.type === 'payant' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'} text-xs`}>
                                  {u.type === 'payant' ? 'Premium' : 'Gratuit'}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <Badge className={`${
                                  u.status === 'actif' ? 'bg-green-500/20 text-green-300 border-green-500/30' :
                                  u.status === 'suspendu' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' :
                                  'bg-red-500/20 text-red-300 border-red-500/30'
                                } text-xs`}>
                                  {u.status === 'actif' ? 'Actif' : u.status === 'suspendu' ? 'Suspendu' : 'Banni'}
                                </Badge>
                              </td>
                              <td className="p-4 hidden lg:table-cell">
                                <div className="flex items-center gap-2">
                                  <Progress value={progress} className="w-16 h-1.5 bg-slate-700" />
                                  <span className="text-xs text-slate-400">{progress}%</span>
                                </div>
                              </td>
                              <td className="p-4 text-xs text-slate-500 hidden xl:table-cell">
                                {u.lastActivity ? new Date(u.lastActivity).toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '-'}
                              </td>
                              <td className="p-4">
                                <div className="flex items-center justify-end gap-1">
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => {
                                      setAdminSelectedUser(u)
                                      loadAdminUserMessages(u.id)
                                      setAdminActiveTab('messages')
                                    }}
                                    className="h-8 w-8 text-slate-400 hover:text-white"
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                  </Button>
                                  {u.status === 'actif' ? (
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      onClick={() => updateUserStatus(u.id, 'suspend')}
                                      className="h-8 w-8 text-yellow-400 hover:text-yellow-300"
                                    >
                                      <Ban className="w-4 h-4" />
                                    </Button>
                                  ) : u.status === 'suspendu' ? (
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      onClick={() => updateUserStatus(u.id, 'activate')}
                                      className="h-8 w-8 text-green-400 hover:text-green-300"
                                    >
                                      <UserCheck className="w-4 h-4" />
                                    </Button>
                                  ) : (
                                    <Button 
                                      variant="ghost" 
                                      size="icon"
                                      onClick={() => updateUserStatus(u.id, 'activate')}
                                      className="h-8 w-8 text-green-400 hover:text-green-300"
                                    >
                                      <UserCheck className="w-4 h-4" />
                                    </Button>
                                  )}
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => updateUserType(u.id, u.type === 'payant' ? 'gratuit' : 'payant')}
                                    className="h-8 w-8 text-blue-400 hover:text-blue-300"
                                  >
                                    <Crown className="w-4 h-4" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon"
                                    onClick={() => deleteUser(u.id)}
                                    className="h-8 w-8 text-red-400 hover:text-red-300"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                    {filteredUsers.length === 0 && (
                      <div className="text-center py-12">
                        <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400">Aucun apprenant trouvé</p>
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab: Codes */}
            <TabsContent value="codes" className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Key className="w-5 h-5 text-yellow-400" />
                    Codes d'Accès Formation Premium
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">200 codes intégrés dans la base de données</p>
                </div>
                <Button 
                  onClick={loadAdminCodes}
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:text-white"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Actualiser
                </Button>
              </div>

              {/* Codes Stats */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold text-white">{adminCodes.length}</p>
                    <p className="text-xs text-slate-400">Total codes</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold text-green-400">{adminCodes.filter(c => c.used).length}</p>
                    <p className="text-xs text-slate-400">Utilisés</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold text-yellow-400">{adminCodes.filter(c => !c.used).length}</p>
                    <p className="text-xs text-slate-400">Disponibles</p>
                  </CardContent>
                </Card>
              </div>

              {/* Search Codes */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Rechercher un code..."
                  value={adminCodeSearch}
                  onChange={(e) => setAdminCodeSearch(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>

              {/* Codes Grid */}
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4">
                  <ScrollArea className="max-h-[500px]">
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
                      {filteredCodes.map((code) => (
                        <div 
                          key={code.id}
                          onClick={() => !code.used && copyCode(code.code)}
                          className={`relative p-2 rounded-lg border cursor-pointer transition-all ${
                            code.used 
                              ? 'bg-green-500/10 border-green-500/30 hover:bg-green-500/20' 
                              : 'bg-slate-700/30 border-slate-600 hover:border-emerald-500/50 hover:bg-slate-700/50'
                          }`}
                          title={code.used ? `Utilisé par ${code.user?.prenom} ${code.user?.nom}` : 'Cliquer pour copier'}
                        >
                          <code className={`text-xs font-mono ${code.used ? 'text-green-400' : 'text-slate-400'}`}>
                            {code.code}
                          </code>
                          {code.used && (
                            <div className="mt-1 text-[9px] text-green-400/70 truncate">
                              {code.user?.prenom} {code.user?.nom?.[0]}.
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {filteredCodes.length === 0 && (
                      <div className="text-center py-12">
                        <Key className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400">Aucun code trouvé</p>
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab: Messages */}
            <TabsContent value="messages" className="space-y-4">
              <div className="grid lg:grid-cols-3 gap-4">
                {/* Conversations List */}
                <Card className="bg-slate-800/50 border-slate-700/50 lg:col-span-1">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-white text-sm">Conversations</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ScrollArea className="max-h-[500px]">
                      {adminConversations.length === 0 ? (
                        <div className="text-center py-8">
                          <MessageCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                          <p className="text-slate-400 text-sm">Aucune conversation</p>
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-700/50">
                          {adminConversations.map((conv) => {
                            const isSelected = adminSelectedUser?.id === conv.user?.id
                            return (
                              <button
                                key={conv.user?.id}
                                onClick={() => {
                                  setAdminSelectedUser(conv.user)
                                  loadAdminUserMessages(conv.user?.id)
                                }}
                                className={`w-full p-3 text-left hover:bg-slate-700/30 transition-colors ${isSelected ? 'bg-emerald-500/10 border-l-2 border-emerald-500' : ''}`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="relative">
                                    <Avatar className="w-10 h-10">
                                      <AvatarFallback className="bg-slate-700 text-slate-300">
                                        {conv.user?.prenom?.[0]}{conv.user?.nom?.[0]}
                                      </AvatarFallback>
                                    </Avatar>
                                    {conv.unreadCount > 0 && (
                                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                                        {conv.unreadCount}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                      <p className="text-sm font-medium text-white truncate">{conv.user?.prenom} {conv.user?.nom}</p>
                                      {conv.lastMessage && (
                                        <span className="text-[10px] text-slate-500">
                                          {new Date(conv.lastMessage.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                        </span>
                                      )}
                                    </div>
                                    {conv.lastMessage && (
                                      <p className="text-xs text-slate-400 truncate">{conv.lastMessage.content}</p>
                                    )}
                                  </div>
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>

                {/* Chat Window */}
                <Card className="bg-slate-800/50 border-slate-700/50 lg:col-span-2">
                  {adminSelectedUser ? (
                    <>
                      <CardHeader className="pb-3 border-b border-slate-700">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-slate-700 text-slate-300">
                              {adminSelectedUser.prenom?.[0]}{adminSelectedUser.nom?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-white text-sm">{adminSelectedUser.prenom} {adminSelectedUser.nom}</CardTitle>
                            <p className="text-xs text-slate-400">{adminSelectedUser.email}</p>
                          </div>
                          <Badge className={`ml-auto ${
                            adminSelectedUser.status === 'actif' ? 'bg-green-500/20 text-green-300' :
                            adminSelectedUser.status === 'suspendu' ? 'bg-yellow-500/20 text-yellow-300' :
                            'bg-red-500/20 text-red-300'
                          } text-xs`}>
                            {adminSelectedUser.status || 'actif'}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0 flex flex-col">
                        {/* Messages */}
                        <ScrollArea className="flex-1 h-[350px] p-4">
                          {adminUserMessages.length === 0 ? (
                            <div className="text-center py-8">
                              <MessageCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                              <p className="text-slate-400 text-sm">Aucun message</p>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {adminUserMessages.map((msg) => (
                                <div 
                                  key={msg.id}
                                  className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                                >
                                  <div className={`max-w-[80%] px-3 py-2 rounded-lg ${
                                    msg.sender === 'admin' 
                                      ? 'bg-emerald-600 text-white' 
                                      : 'bg-slate-700 text-slate-200'
                                  }`}>
                                    <p className="text-sm">{msg.content}</p>
                                    <p className={`text-[10px] mt-1 ${msg.sender === 'admin' ? 'text-emerald-200' : 'text-slate-500'}`}>
                                      {new Date(msg.createdAt).toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </ScrollArea>
                        
                        {/* Input */}
                        <div className="p-3 border-t border-slate-700">
                          <div className="flex gap-2">
                            <Input
                              placeholder="Votre réponse..."
                              value={adminNewMessage}
                              onChange={(e) => setAdminNewMessage(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && sendAdminMessage()}
                              className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500"
                            />
                            <Button onClick={sendAdminMessage} className="bg-emerald-600 hover:bg-emerald-500">
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </>
                  ) : (
                    <div className="text-center py-20">
                      <MessageCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">Sélectionnez une conversation</p>
                    </div>
                  )}
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    )
  }
  
  // Main render
  const renderContent = () => {
    switch (currentPage) {
      case 'accueil': return renderAccueil()
      case 'choix': return renderChoix()
      case 'inscription': return renderInscription()
      case 'modules': return renderModulesOverview()
      case 'module-detail': return renderModuleDetail()
      case 'admin': return renderAdmin()
      case 'admin-login': return renderAdminLogin()
      default: return renderAccueil()
    }
  }
  
  return renderContent()
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Chargement...</p>
        </div>
      </div>
    }>
      <SIGPlatformContent />
    </Suspense>
  )
}
