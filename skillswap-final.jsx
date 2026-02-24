import React, { useState } from 'react';
import { Search, Filter, Star, Clock, Users, BookOpen, Code, Languages, Palette, TrendingUp, MessageCircle, Calendar, MapPin, Award, Menu, X, Bell, Settings, LogOut, Plus, Edit, Trash2, Check, XCircle, Eye, BarChart3, Trophy, Target, Zap, Heart, Send, Upload, Download, ChevronRight, ArrowRight, Sparkles, GraduationCap, Medal, Crown, Globe } from 'lucide-react';

const SkillSwapFinal = () => {
  const [language, setLanguage] = useState('en'); // en or fr
  const [userRole, setUserRole] = useState('student'); // student, school_admin, super_admin
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Translations
  const t = {
    en: {
      // Navigation
      explore: 'Explore',
      teach: 'Teach',
      mySessions: 'My Sessions',
      contest: 'Contest',
      profile: 'Profile',
      dashboard: 'Dashboard',
      students: 'Students',
      sessions: 'Sessions',
      reports: 'Reports',
      globalView: 'Global View',
      schools: 'Schools',
      contestMgmt: 'Contest',
      settings: 'Settings',
      
      // Landing Page
      landingTitle: 'Skill Exchange',
      landingSubtitle: 'The first Tunisian peer-to-peer learning platform for engineering students. Teach what you master, learn what you need.',
      exploreSkills: 'Explore Skills',
      learnMore: 'Learn More',
      contestLaunched: 'National Contest 2026 Launched!',
      engineeringSchools: 'Engineering Schools',
      activeStudents: 'Students',
      availableSkills: 'Skills',
      completedSessions: 'Sessions',
      participatingSchools: 'Participating Schools',
      
      // Features
      annualContest: 'Annual Contest',
      annualContestDesc: 'Participate in the national contest and win prizes up to 500 TND + internships',
      creditSystem: 'Credit System',
      creditSystemDesc: 'Teach to earn credits, spend them to learn new skills',
      activeCommunity: 'Active Community',
      activeCommunityDesc: 'Connect with passionate students from all engineering schools',
      
      // Home
      hello: 'Hello',
      whatLearnToday: 'What do you want to learn today?',
      creditsAvailable: 'Credits Available',
      sessionsCompleted: 'Sessions Completed',
      averageRating: 'Average Rating',
      contestRanking: 'Contest Ranking',
      searchPlaceholder: 'Search for a skill, student or school...',
      categories: 'Categories',
      allSkills: 'All',
      programming: 'Programming',
      languages: 'Languages',
      design: 'Design',
      business: 'Business',
      skillsAvailable: 'Skills Available',
      filterBtn: 'Filter',
      credits: 'Credits',
      bookSession: 'Book',
      
      // Contest
      nationalContest2026: 'National Contest 2026',
      bestSkillSwapper: 'Best SkillSwapper of the Year',
      firstPlace: '1st Place + Internship',
      secondPlace: '2nd Place',
      thirdPlace: '3rd Place',
      closingDate: 'Closing',
      ceremony: 'Ceremony',
      yourRanking: 'Your Ranking',
      nationalRank: 'National Rank',
      totalScore: 'Total Score',
      sessionsTaught: 'Sessions Taught',
      avgRating: 'Avg Rating',
      keepGoing: 'Keep going! You need',
      moreSessionsTop10: 'more taught sessions to enter the Top 10!',
      nationalLeaderboard: 'National Leaderboard',
      points: 'points',
      
      // Teach
      teachNewSkill: 'Teach a New Skill',
      shareKnowledge: 'Share your knowledge with fellow students and earn credits',
      skillTitle: 'Skill Title',
      skillTitlePlaceholder: 'e.g., Python Programming, Spanish Conversation',
      category: 'Category',
      skillLevel: 'Skill Level',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      description: 'Description',
      descriptionPlaceholder: 'Describe what students will learn, your teaching approach, and any prerequisites...',
      creditsPerSession: 'Credits per Session',
      recommended: 'Recommended: 2-5 credits per hour',
      availability: 'Availability',
      availabilityPlaceholder: 'e.g., Weekday evenings, Weekends, Flexible',
      preferredLocation: 'Preferred Location',
      library: 'Library',
      studyRoom: 'Study Room A',
      cafeteria: 'Cafeteria',
      online: 'Online (Video call)',
      flexible: 'Flexible',
      publishSkill: 'Publish Skill',
      saveDraft: 'Save Draft',
      
      // Sessions
      upcomingSessions: 'Upcoming Sessions',
      learning: 'Learning',
      teaching: 'Teaching',
      confirmed: 'Confirmed',
      with: 'with',
      to: 'to',
      pendingRequests: 'Pending Requests',
      requestToLearn: 'Request to learn from',
      requestFrom: 'Request from',
      requested: 'Requested',
      received: 'Received',
      viewDetails: 'View Details',
      cancel: 'Cancel',
      accept: 'Accept',
      decline: 'Decline',
      completedSessions: 'Completed Sessions',
      leaveReview: 'Leave Review',
      
      // Profile
      joinDate: 'Member since',
      skillsITeach: 'Skills I Teach',
      skillsLearning: 'Skills I\'m Learning',
      manage: 'Manage',
      addNewSkill: '+ Add New Skill',
      addLearningGoal: '+ Add Learning Goal',
      recentActivity: 'Recent Activity',
      completedSession: 'Completed session',
      receivedReview: 'Received 5-star review',
      startedLearning: 'Started learning',
      daysAgo: 'days ago',
      editProfile: 'Edit Profile',
      
      // Admin
      schoolDashboard: 'School Dashboard',
      overviewSchool: 'Overview of your school',
      activeStudentsLabel: 'Active Students',
      sessionsThisMonth: 'Sessions This Month',
      skills: 'Skills',
      avgRatingLabel: 'Average Rating',
      recentActivity: 'Recent Activity',
      newRegistration: 'New registration',
      sessionCompleted: 'Session completed',
      newSkill: 'New skill',
      review5Stars: 'Review 5⭐',
      popularSkills: 'Popular Skills',
      pendingApproval: 'Pending Approval',
      
      // Super Admin
      superAdminDashboard: 'Super Admin Dashboard',
      nationalOverview: 'National Overview - All Schools',
      activeSchools: 'Active Schools',
      totalStudents: 'Total Students',
      totalSessions: 'Total Sessions',
      globalRating: 'Global Rating',
      participatingSchoolsTitle: 'Participating Schools',
      addSchool: 'Add School',
      engagement: 'Engagement',
      contestManagement: 'Contest Management',
      nationalContest: 'National Contest 2026',
      contestMgmtDesc: 'Annual contest management',
      participants: 'Participants',
      daysRemaining: 'Days Remaining',
      prizeBudget: 'Prize Budget',
      manageContest: 'Manage Contest',
      
      // Common
      login: 'Login',
      register: 'Register',
      getStarted: 'Get Started',
      notifications: 'Notifications',
      logout: 'Logout',
      minutes: 'min',
      ago: 'ago',
      hour: 'h',
      hours: 'hours',
      pending: 'Pending',
      active: 'Active',
      
      // Days
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
    },
    fr: {
      // Navigation
      explore: 'Explorer',
      teach: 'Enseigner',
      mySessions: 'Mes Sessions',
      contest: 'Concours',
      profile: 'Profil',
      dashboard: 'Tableau de bord',
      students: 'Étudiants',
      sessions: 'Sessions',
      reports: 'Rapports',
      globalView: 'Vue Globale',
      schools: 'Écoles',
      contestMgmt: 'Concours',
      settings: 'Paramètres',
      
      // Landing Page
      landingTitle: 'Échange de Compétences',
      landingSubtitle: 'La première plateforme tunisienne d\'apprentissage peer-to-peer entre ingénieurs. Enseigne ce que tu maîtrises, apprends ce dont tu as besoin.',
      exploreSkills: 'Explorer les compétences',
      learnMore: 'En savoir plus',
      contestLaunched: 'Concours National 2026 Lancé!',
      engineeringSchools: 'Écoles d\'Ingénieurs',
      activeStudents: 'Étudiants',
      availableSkills: 'Compétences',
      completedSessions: 'Sessions',
      participatingSchools: 'Écoles Participantes',
      
      // Features
      annualContest: 'Concours Annuel',
      annualContestDesc: 'Participe au concours national et gagne des prix jusqu\'à 500 TND + stages',
      creditSystem: 'Système de Crédits',
      creditSystemDesc: 'Enseigne pour gagner des crédits, utilise-les pour apprendre',
      activeCommunity: 'Communauté Active',
      activeCommunityDesc: 'Connecte avec des étudiants passionnés de toutes les écoles',
      
      // Home
      hello: 'Bonjour',
      whatLearnToday: 'Qu\'est-ce que tu veux apprendre aujourd\'hui ?',
      creditsAvailable: 'Crédits disponibles',
      sessionsCompleted: 'Sessions complétées',
      averageRating: 'Note moyenne',
      contestRanking: 'Classement concours',
      searchPlaceholder: 'Recherche une compétence, un étudiant ou une école...',
      categories: 'Catégories',
      allSkills: 'Tous',
      programming: 'Programmation',
      languages: 'Langues',
      design: 'Design',
      business: 'Business',
      skillsAvailable: 'Compétences disponibles',
      filterBtn: 'Filtrer',
      credits: 'Crédits',
      bookSession: 'Réserver',
      
      // Contest
      nationalContest2026: 'Concours National 2026',
      bestSkillSwapper: 'Meilleur SkillSwapper de l\'Année',
      firstPlace: '1ère Place + Stage',
      secondPlace: '2ème Place',
      thirdPlace: '3ème Place',
      closingDate: 'Clôture',
      ceremony: 'Cérémonie',
      yourRanking: 'Ton Classement',
      nationalRank: 'Rang National',
      totalScore: 'Score Total',
      sessionsTaught: 'Sessions Enseignées',
      avgRating: 'Note Moyenne',
      keepGoing: 'Continue comme ça! Il te faut encore',
      moreSessionsTop10: 'sessions enseignées pour entrer dans le Top 10!',
      nationalLeaderboard: 'Classement National',
      points: 'points',
      
      // Teach
      teachNewSkill: 'Enseigner une Nouvelle Compétence',
      shareKnowledge: 'Partage tes connaissances avec d\'autres étudiants et gagne des crédits',
      skillTitle: 'Titre de la Compétence',
      skillTitlePlaceholder: 'ex: Programmation Python, Conversation Espagnole',
      category: 'Catégorie',
      skillLevel: 'Niveau',
      beginner: 'Débutant',
      intermediate: 'Intermédiaire',
      advanced: 'Avancé',
      description: 'Description',
      descriptionPlaceholder: 'Décris ce que les étudiants apprendront, ton approche pédagogique...',
      creditsPerSession: 'Crédits par Session',
      recommended: 'Recommandé: 2-5 crédits par heure',
      availability: 'Disponibilité',
      availabilityPlaceholder: 'ex: Soirs en semaine, Weekends, Flexible',
      preferredLocation: 'Lieu Préféré',
      library: 'Bibliothèque',
      studyRoom: 'Salle d\'étude A',
      cafeteria: 'Cafétéria',
      online: 'En ligne (Visio)',
      flexible: 'Flexible',
      publishSkill: 'Publier',
      saveDraft: 'Brouillon',
      
      // Sessions
      upcomingSessions: 'Sessions à Venir',
      learning: 'Apprentissage',
      teaching: 'Enseignement',
      confirmed: 'Confirmé',
      with: 'avec',
      to: 'à',
      pendingRequests: 'Demandes en Attente',
      requestToLearn: 'Demande pour apprendre de',
      requestFrom: 'Demande de',
      requested: 'Demandé',
      received: 'Reçu',
      viewDetails: 'Voir Détails',
      cancel: 'Annuler',
      accept: 'Accepter',
      decline: 'Refuser',
      completedSessions: 'Sessions Complétées',
      leaveReview: 'Laisser un Avis',
      
      // Profile
      joinDate: 'Membre depuis',
      skillsITeach: 'Compétences que j\'Enseigne',
      skillsLearning: 'Compétences que j\'Apprends',
      manage: 'Gérer',
      addNewSkill: '+ Ajouter Compétence',
      addLearningGoal: '+ Ajouter Objectif',
      recentActivity: 'Activité Récente',
      completedSession: 'Session complétée',
      receivedReview: 'Avis 5 étoiles reçu',
      startedLearning: 'Apprentissage commencé',
      daysAgo: 'jours',
      editProfile: 'Modifier Profil',
      
      // Admin
      schoolDashboard: 'Tableau de Bord École',
      overviewSchool: 'Vue d\'ensemble de votre école',
      activeStudentsLabel: 'Étudiants Actifs',
      sessionsThisMonth: 'Sessions ce Mois',
      skills: 'Compétences',
      avgRatingLabel: 'Note Moyenne',
      recentActivity: 'Activité Récente',
      newRegistration: 'Nouvelle inscription',
      sessionCompleted: 'Session complétée',
      newSkill: 'Nouvelle compétence',
      review5Stars: 'Avis 5⭐',
      popularSkills: 'Compétences Populaires',
      pendingApproval: 'En Attente d\'Approbation',
      
      // Super Admin
      superAdminDashboard: 'Tableau de Bord Super Admin',
      nationalOverview: 'Vue Nationale - Toutes les Écoles',
      activeSchools: 'Écoles Actives',
      totalStudents: 'Total Étudiants',
      totalSessions: 'Total Sessions',
      globalRating: 'Note Globale',
      participatingSchoolsTitle: 'Écoles Participantes',
      addSchool: 'Ajouter École',
      engagement: 'Engagement',
      contestManagement: 'Gestion Concours',
      nationalContest: 'Concours National 2026',
      contestMgmtDesc: 'Gestion du concours annuel',
      participants: 'Participants',
      daysRemaining: 'Jours Restants',
      prizeBudget: 'Budget Prix',
      manageContest: 'Gérer Concours',
      
      // Common
      login: 'Connexion',
      register: 'Inscription',
      getStarted: 'Commencer',
      notifications: 'Notifications',
      logout: 'Déconnexion',
      minutes: 'min',
      ago: 'il y a',
      hour: 'h',
      hours: 'heures',
      pending: 'En attente',
      active: 'Actif',
      
      // Days
      monday: 'Lundi',
      tuesday: 'Mardi',
      wednesday: 'Mercredi',
      thursday: 'Jeudi',
      friday: 'Vendredi',
      saturday: 'Samedi',
      sunday: 'Dimanche',
    }
  };

  const trans = t[language];

  // Sample data
  const schools = [
    { id: 1, name: 'ENIT', fullName: 'École Nationale d\'Ingénieurs de Carthage', students: 1250, activeUsers: 580, sessions: 1240, logo: '🏛️', color: '#3B82F6', city: 'Tunis' },
    { id: 2, name: 'INSAT', fullName: 'Institut National des Sciences Appliquées', students: 2100, activeUsers: 920, sessions: 2450, logo: '🎓', color: '#8B5CF6', city: 'Tunis' },
    { id: 3, name: 'ESPRIT', fullName: 'École Supérieure Privée d\'Ingénierie', students: 3200, activeUsers: 1250, sessions: 3100, logo: '🚀', color: '#EC4899', city: 'Ariana' },
    { id: 4, name: 'ENIM', fullName: 'École Nationale d\'Ingénieurs de Monastir', students: 1800, activeUsers: 670, sessions: 1580, logo: '⚙️', color: '#10B981', city: 'Monastir' },
    { id: 5, name: 'ENIG', fullName: 'École Nationale d\'Ingénieurs de Gabès', students: 900, activeUsers: 380, sessions: 820, logo: '🌟', color: '#F59E0B', city: 'Gabès' },
  ];

  const categories = [
    { id: 'all', name: trans.allSkills, icon: BookOpen, color: '#6366F1' },
    { id: 'programming', name: trans.programming, icon: Code, color: '#8B5CF6' },
    { id: 'languages', name: trans.languages, icon: Languages, color: '#10B981' },
    { id: 'design', name: trans.design, icon: Palette, color: '#EC4899' },
    { id: 'business', name: trans.business, icon: TrendingUp, color: '#F59E0B' },
  ];

  const skills = [
    {
      id: 1,
      title: language === 'en' ? 'Python & Data Science' : 'Python & Data Science',
      teacher: 'Ahmed Ben Salem',
      school: 'ENIT',
      department: language === 'en' ? 'Computer Science - 3rd Year' : 'Informatique - 3ème année',
      category: 'programming',
      level: trans.intermediate,
      rating: 4.9,
      reviews: 28,
      credits: 4,
      availability: language === 'en' ? 'Weekday evenings' : 'Soir en semaine',
      image: '🐍',
      description: language === 'en' ? 'Master Python, pandas, numpy and build your first machine learning projects.' : 'Maîtrisez Python, pandas, numpy et créez vos premiers projets de machine learning.',
      tags: ['Python', 'ML', 'Data Science']
    },
    {
      id: 2,
      title: language === 'en' ? 'Conversational German' : 'Allemand Conversationnel',
      teacher: 'Mariem Khalil',
      school: 'INSAT',
      department: language === 'en' ? 'Mechanical Engineering - 2nd Year' : 'Génie Mécanique - 2ème année',
      category: 'languages',
      level: trans.beginner,
      rating: 4.8,
      reviews: 19,
      credits: 3,
      availability: language === 'en' ? 'Weekends' : 'Weekends',
      image: '🇩🇪',
      description: language === 'en' ? 'German conversations for daily life and certification preparation.' : 'Conversations en allemand pour le quotidien et la préparation aux certifications.',
      tags: language === 'en' ? ['German', 'B1', 'Conversation'] : ['Allemand', 'B1', 'Conversation']
    },
    {
      id: 3,
      title: language === 'en' ? 'UI/UX Design with Figma' : 'UI/UX Design avec Figma',
      teacher: 'Yasmine Trabelsi',
      school: 'ESPRIT',
      department: language === 'en' ? 'Software Engineering - 3rd Year' : 'Génie Logiciel - 3ème année',
      category: 'design',
      level: trans.intermediate,
      rating: 5.0,
      reviews: 34,
      credits: 4,
      availability: trans.flexible,
      image: '🎨',
      description: language === 'en' ? 'Create modern interfaces and professional-quality interactive prototypes.' : 'Créez des interfaces modernes et des prototypes interactifs de qualité professionnelle.',
      tags: ['Figma', 'UI/UX', 'Prototyping']
    },
    {
      id: 4,
      title: language === 'en' ? 'Advanced React & TypeScript' : 'React & TypeScript Avancé',
      teacher: 'Mohamed Amine Jebali',
      school: 'ENIT',
      department: language === 'en' ? 'Computer Science - 4th Year' : 'Informatique - 4ème année',
      category: 'programming',
      level: trans.advanced,
      rating: 4.9,
      reviews: 16,
      credits: 5,
      availability: language === 'en' ? 'Monday & Wednesday' : 'Lundi & Mercredi',
      image: '⚛️',
      description: language === 'en' ? 'Build modern React applications with TypeScript, hooks and best practices.' : 'Développement d\'applications React modernes avec TypeScript, hooks et best practices.',
      tags: ['React', 'TypeScript', 'Frontend']
    },
    {
      id: 5,
      title: language === 'en' ? 'Entrepreneurship & Pitching' : 'Entrepreneuriat & Pitch',
      teacher: 'Salma Bouazizi',
      school: 'ESPRIT',
      department: language === 'en' ? 'Civil Engineering - 3rd Year' : 'Génie Civil - 3ème année',
      category: 'business',
      level: language === 'en' ? 'All levels' : 'Tous niveaux',
      rating: 4.7,
      reviews: 25,
      credits: 3,
      availability: language === 'en' ? 'Tuesday evening' : 'Mardi soir',
      image: '💼',
      description: language === 'en' ? 'Develop your business plan and learn to pitch your startup effectively.' : 'Développez votre business plan et apprenez à pitcher votre startup efficacement.',
      tags: ['Startup', 'Pitch', 'Business Plan']
    },
    {
      id: 6,
      title: language === 'en' ? 'Spanish for Travel' : 'Espagnol pour Voyager',
      teacher: 'Karim Messaoudi',
      school: 'ENIM',
      department: language === 'en' ? 'Electrical Engineering - 2nd Year' : 'Génie Électrique - 2ème année',
      category: 'languages',
      level: trans.beginner,
      rating: 4.6,
      reviews: 14,
      credits: 2,
      availability: language === 'en' ? 'Weekends' : 'Weekends',
      image: '🇪🇸',
      description: language === 'en' ? 'Practical Spanish for your travels and international exchanges.' : 'Espagnol pratique pour vos voyages et échanges internationaux.',
      tags: language === 'en' ? ['Spanish', 'Travel', 'A1-A2'] : ['Espagnol', 'Voyage', 'A1-A2']
    }
  ];

  const contestLeaderboard = [
    { rank: 1, name: 'Yasmine Trabelsi', school: 'ESPRIT', score: 9540, sessions: 42, rating: 5.0, avatar: '👩', badge: '🏆' },
    { rank: 2, name: 'Ahmed Ben Salem', school: 'ENIT', score: 9180, sessions: 38, rating: 4.9, avatar: '👨', badge: '🥈' },
    { rank: 3, name: 'Mohamed Amine Jebali', school: 'ENIT', score: 8920, sessions: 35, rating: 4.9, avatar: '👨', badge: '🥉' },
    { rank: 4, name: 'Salma Bouazizi', school: 'ESPRIT', score: 8650, sessions: 33, rating: 4.7, avatar: '👩', badge: '🎖️' },
    { rank: 5, name: 'Mariem Khalil', school: 'INSAT', score: 8380, sessions: 31, rating: 4.8, avatar: '👩', badge: '🎖️' },
  ];

  const myProfile = {
    name: 'Amine Trabelsi',
    email: 'amine.trabelsi@enit.rnu.tn',
    school: 'ENIT',
    department: language === 'en' ? 'Computer Science - 3rd Year' : 'Informatique - 3ème année',
    credits: 18,
    skillsTeaching: ['Angular', 'Spring Boot', 'Docker'],
    skillsLearning: ['Machine Learning', language === 'en' ? 'German' : 'Allemand'],
    sessionsCompleted: 12,
    sessionsTaught: 8,
    rating: 4.8,
    joinDate: language === 'en' ? 'Sept 2024' : 'Sept 2024',
    contestRank: 15,
    contestScore: 7850
  };

  const filteredSkills = skills.filter(skill => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.teacher.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Language Switcher Component
  const LanguageSwitcher = () => (
    <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-md text-sm font-bold transition flex items-center space-x-1 ${
          language === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <span>🇬🇧</span>
        <span>EN</span>
      </button>
      <button
        onClick={() => setLanguage('fr')}
        className={`px-3 py-1.5 rounded-md text-sm font-bold transition flex items-center space-x-1 ${
          language === 'fr' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        <span>🇫🇷</span>
        <span>FR</span>
      </button>
    </div>
  );

  // Landing Page
  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-cyan-400 to-purple-500 p-2.5 rounded-xl">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">SkillSwap</h1>
                <p className="text-xs text-cyan-300 font-medium">{trans.engineeringSchools}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <button 
                onClick={() => { setCurrentPage('login'); setUserRole('student'); }}
                className="px-6 py-2.5 text-white font-semibold hover:bg-white/10 rounded-lg transition"
              >
                {trans.login}
              </button>
              <button 
                onClick={() => { setCurrentPage('home'); setUserRole('student'); }}
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold rounded-lg hover:shadow-xl hover:scale-105 transition"
              >
                {trans.getStarted}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-cyan-400/20 px-4 py-2 rounded-full mb-6 border border-cyan-400/30">
            <Trophy className="w-4 h-4 text-cyan-300" />
            <span className="text-cyan-300 font-semibold text-sm">{trans.contestLaunched}</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            {trans.landingTitle.split(' ')[0]}<br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {trans.landingTitle.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            {trans.landingSubtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => { setCurrentPage('home'); setUserRole('student'); }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:scale-105 transition flex items-center space-x-2"
            >
              <span>{trans.exploreSkills}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-xl border-2 border-white/30 hover:bg-white/20 transition">
              {trans.learnMore}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: GraduationCap, label: trans.participatingSchools, value: '12+', color: 'from-cyan-400 to-blue-500' },
            { icon: Users, label: trans.activeStudents, value: '3,500+', color: 'from-purple-400 to-pink-500' },
            { icon: BookOpen, label: trans.availableSkills, value: '450+', color: 'from-green-400 to-teal-500' },
            { icon: Zap, label: trans.completedSessions, value: '8,200+', color: 'from-orange-400 to-red-500' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Schools Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-black text-white mb-8 text-center">{trans.participatingSchools}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {schools.map(school => (
              <div key={school.id} className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition text-center">
                <div className="text-4xl mb-3">{school.logo}</div>
                <div className="text-lg font-bold text-white">{school.name}</div>
                <div className="text-sm text-gray-300 mt-1">{school.students} {language === 'en' ? 'students' : 'étudiants'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Trophy,
              title: trans.annualContest,
              description: trans.annualContestDesc,
              gradient: 'from-yellow-400 to-orange-500'
            },
            {
              icon: Target,
              title: trans.creditSystem,
              description: trans.creditSystemDesc,
              gradient: 'from-cyan-400 to-blue-500'
            },
            {
              icon: Heart,
              title: trans.activeCommunity,
              description: trans.activeCommunityDesc,
              gradient: 'from-pink-400 to-purple-500'
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition">
              <div className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Navigation Component (for logged in users)
  const Navigation = () => (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-cyan-500 to-purple-600 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black text-gray-900">SkillSwap</h1>
              <p className="text-xs text-gray-500 font-medium">{myProfile.school}</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          {userRole === 'student' && (
            <div className="hidden md:flex space-x-1">
              <button onClick={() => setCurrentPage('home')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'home' ? 'bg-purple-50 text-purple-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.explore}
              </button>
              <button onClick={() => setCurrentPage('teach')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'teach' ? 'bg-purple-50 text-purple-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.teach}
              </button>
              <button onClick={() => setCurrentPage('sessions')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'sessions' ? 'bg-purple-50 text-purple-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.mySessions}
              </button>
              <button onClick={() => setCurrentPage('contest')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'contest' ? 'bg-purple-50 text-purple-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                <Trophy className="w-4 h-4 inline mr-1" />
                {trans.contest}
              </button>
              <button onClick={() => setCurrentPage('profile')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'profile' ? 'bg-purple-50 text-purple-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.profile}
              </button>
            </div>
          )}

          {userRole === 'school_admin' && (
            <div className="hidden md:flex space-x-1">
              <button onClick={() => setCurrentPage('admin_dashboard')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'admin_dashboard' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.dashboard}
              </button>
              <button onClick={() => setCurrentPage('admin_students')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'admin_students' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.students}
              </button>
              <button onClick={() => setCurrentPage('admin_sessions')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'admin_sessions' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.sessions}
              </button>
              <button onClick={() => setCurrentPage('admin_reports')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'admin_reports' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.reports}
              </button>
            </div>
          )}

          {userRole === 'super_admin' && (
            <div className="hidden md:flex space-x-1">
              <button onClick={() => setCurrentPage('super_dashboard')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'super_dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.globalView}
              </button>
              <button onClick={() => setCurrentPage('super_schools')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'super_schools' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.schools}
              </button>
              <button onClick={() => setCurrentPage('super_contest')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'super_contest' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.contestMgmt}
              </button>
              <button onClick={() => setCurrentPage('super_settings')} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${currentPage === 'super_settings' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {trans.settings}
              </button>
            </div>
          )}

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
            {userRole === 'student' && (
              <div className="bg-gradient-to-r from-cyan-50 to-purple-50 px-4 py-2 rounded-full border border-purple-200">
                <span className="text-sm font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
                  {myProfile.credits} {trans.credits}
                </span>
              </div>
            )}
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {myProfile.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );

  // Student Home Page
  const StudentHomePage = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-3xl p-8 mb-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-3">{trans.hello} {myProfile.name.split(' ')[0]}! 👋</h2>
          <p className="text-cyan-100 mb-6 text-lg">{trans.whatLearnToday}</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
              <div className="text-3xl font-black">{myProfile.credits}</div>
              <div className="text-sm text-cyan-100">{trans.creditsAvailable}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
              <div className="text-3xl font-black">{myProfile.sessionsCompleted}</div>
              <div className="text-sm text-cyan-100">{trans.sessionsCompleted}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
              <div className="text-3xl font-black">{myProfile.rating} ⭐</div>
              <div className="text-sm text-cyan-100">{trans.averageRating}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
              <div className="text-3xl font-black">#{myProfile.contestRank}</div>
              <div className="text-sm text-cyan-100">{trans.contestRanking}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder={trans.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-gray-900">{trans.categories}</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold transition shadow-sm ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills Grid */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-gray-900">
            {filteredSkills.length} {trans.skillsAvailable}
          </h3>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-semibold">
            <Filter className="w-5 h-5" />
            <span>{trans.filterBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map(skill => (
            <div key={skill.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-purple-300 transition group">
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl group-hover:scale-110 transition">{skill.image}</div>
                <div className="flex flex-col items-end space-y-2">
                  <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold rounded-full">
                    {skill.credits} {trans.credits}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                    {skill.school}
                  </span>
                </div>
              </div>

              <h4 className="text-xl font-black text-gray-900 mb-2 group-hover:text-purple-600 transition">{skill.title}</h4>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{skill.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {skill.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-lg">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center text-gray-600">
                  <Users className="w-4 h-4 mr-2" />
                  <span className="font-medium">{skill.teacher}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {skill.availability}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-sm font-black text-gray-900">{skill.rating}</span>
                  <span className="text-sm text-gray-500">({skill.reviews})</span>
                </div>
                <button className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-bold rounded-xl hover:shadow-lg hover:scale-105 transition">
                  {trans.bookSession}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Contest Page
  const ContestPage = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Hero */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-10 mb-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20">
          <Trophy className="w-64 h-64" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <Crown className="w-12 h-12" />
            <h1 className="text-5xl font-black">{trans.nationalContest2026}</h1>
          </div>
          <p className="text-2xl font-bold text-yellow-100 mb-6">{trans.bestSkillSwapper}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30">
              <div className="text-5xl font-black mb-2">500 TND</div>
              <div className="text-lg font-bold text-yellow-100">{trans.firstPlace}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30">
              <div className="text-5xl font-black mb-2">300 TND</div>
              <div className="text-lg font-bold text-yellow-100">{trans.secondPlace}</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30">
              <div className="text-5xl font-black mb-2">200 TND</div>
              <div className="text-lg font-bold text-yellow-100">{trans.thirdPlace}</div>
            </div>
          </div>
          <div className="mt-6 text-lg font-semibold">
            ⏰ {trans.closingDate}: {language === 'en' ? 'June 30, 2026' : '30 Juin 2026'} • 🏆 {trans.ceremony}: {language === 'en' ? 'July 2026' : 'Juillet 2026'}
          </div>
        </div>
      </div>

      {/* Your Ranking */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 mb-8">
        <h2 className="text-2xl font-black text-gray-900 mb-6">{trans.yourRanking}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-black text-purple-600 mb-2">#{myProfile.contestRank}</div>
            <div className="text-sm text-gray-600 font-semibold">{trans.nationalRank}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-cyan-600 mb-2">{myProfile.contestScore}</div>
            <div className="text-sm text-gray-600 font-semibold">{trans.totalScore}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-green-600 mb-2">{myProfile.sessionsTaught}</div>
            <div className="text-sm text-gray-600 font-semibold">{trans.sessionsTaught}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-orange-600 mb-2">{myProfile.rating} ⭐</div>
            <div className="text-sm text-gray-600 font-semibold">{trans.avgRating}</div>
          </div>
        </div>
        <div className="mt-6 p-4 bg-purple-50 rounded-xl border border-purple-200">
          <p className="text-sm text-purple-900 font-semibold">
            💡 {trans.keepGoing} <strong>5</strong> {trans.moreSessionsTop10}
          </p>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-8">
        <h2 className="text-2xl font-black text-gray-900 mb-6">🏆 {trans.nationalLeaderboard}</h2>
        <div className="space-y-3">
          {contestLeaderboard.map((student, index) => (
            <div key={index} className={`flex items-center justify-between p-5 rounded-xl transition ${
              index < 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300' : 'bg-gray-50 border border-gray-200'
            }`}>
              <div className="flex items-center space-x-4">
                <div className={`text-3xl font-black ${index === 0 ? 'text-yellow-500' : index === 1 ? 'text-gray-400' : index === 2 ? 'text-orange-600' : 'text-gray-400'}`}>
                  {student.badge}
                </div>
                <div className="text-4xl">{student.avatar}</div>
                <div>
                  <div className="font-black text-gray-900 text-lg">{student.name}</div>
                  <div className="text-sm text-gray-600 font-semibold">{student.school}</div>
                </div>
              </div>
              <div className="flex items-center space-x-8">
                <div className="text-right">
                  <div className="text-2xl font-black text-purple-600">{student.score}</div>
                  <div className="text-xs text-gray-500 font-semibold">{trans.points}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">{student.sessions}</div>
                  <div className="text-xs text-gray-500 font-semibold">{trans.sessions}</div>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-black text-gray-900">{student.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // School Admin Dashboard
  const SchoolAdminDashboard = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">{trans.schoolDashboard}</h1>
        <p className="text-gray-600 font-medium">{trans.overviewSchool}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: trans.activeStudentsLabel, value: '580', icon: Users, color: 'from-blue-500 to-blue-600', change: '+12%' },
          { label: trans.sessionsThisMonth, value: '156', icon: BookOpen, color: 'from-green-500 to-green-600', change: '+8%' },
          { label: trans.skills, value: '89', icon: Target, color: 'from-purple-500 to-purple-600', change: '+5' },
          { label: trans.avgRatingLabel, value: '4.7', icon: Star, color: 'from-yellow-500 to-yellow-600', change: '+0.2' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <div className="text-3xl font-black text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
          <h3 className="text-lg font-black text-gray-900 mb-4">{trans.recentActivity}</h3>
          <div className="space-y-3">
            {[
              { action: trans.newRegistration, user: 'Ahmed Khalil', time: language === 'en' ? '5 min ago' : 'Il y a 5 min', type: 'success' },
              { action: trans.sessionCompleted, user: 'Mariem Ben Ali', time: language === 'en' ? '12 min ago' : 'Il y a 12 min', type: 'info' },
              { action: trans.newSkill, user: 'Salah Eddine', time: language === 'en' ? '1h ago' : 'Il y a 1h', type: 'warning' },
              { action: trans.review5Stars, user: 'Yasmine Trabelsi', time: language === 'en' ? '2h ago' : 'Il y a 2h', type: 'success' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${activity.type === 'success' ? 'bg-green-500' : activity.type === 'info' ? 'bg-blue-500' : 'bg-yellow-500'}`}></div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{activity.action}</div>
                    <div className="text-xs text-gray-600">{activity.user}</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 font-medium">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
          <h3 className="text-lg font-black text-gray-900 mb-4">{trans.popularSkills}</h3>
          <div className="space-y-3">
            {[
              { skill: 'Python Programming', count: 45, color: 'bg-blue-500' },
              { skill: 'UI/UX Design', count: 38, color: 'bg-purple-500' },
              { skill: 'Machine Learning', count: 32, color: 'bg-green-500' },
              { skill: 'React.js', count: 28, color: 'bg-cyan-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-gray-900">{item.skill}</span>
                  <span className="text-sm font-bold text-gray-600">{item.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`${item.color} h-2 rounded-full`} style={{width: `${(item.count / 45) * 100}%`}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
        <h3 className="text-lg font-black text-gray-900 mb-4">{trans.pendingApproval}</h3>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl border border-yellow-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  AB
                </div>
                <div>
                  <div className="font-bold text-gray-900">Ahmed Ben Salah</div>
                  <div className="text-sm text-gray-600">ahmed.bensalah@enit.rnu.tn • {language === 'en' ? 'Computer Science 2nd year' : 'Informatique 2ème année'}</div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-green-500 text-white font-bold text-sm rounded-lg hover:bg-green-600 transition">
                  <Check className="w-4 h-4" />
                </button>
                <button className="px-4 py-2 bg-red-500 text-white font-bold text-sm rounded-lg hover:bg-red-600 transition">
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Super Admin Dashboard
  const SuperAdminDashboard = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">{trans.superAdminDashboard}</h1>
        <p className="text-gray-600 font-medium">{trans.nationalOverview}</p>
      </div>

      {/* Global Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        {[
          { label: trans.activeSchools, value: '12', icon: GraduationCap, color: 'from-indigo-500 to-indigo-600' },
          { label: trans.totalStudents, value: '3,547', icon: Users, color: 'from-blue-500 to-blue-600' },
          { label: trans.totalSessions, value: '8,234', icon: BookOpen, color: 'from-green-500 to-green-600' },
          { label: trans.skills, value: '452', icon: Target, color: 'from-purple-500 to-purple-600' },
          { label: trans.globalRating, value: '4.8', icon: Star, color: 'from-yellow-500 to-yellow-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition">
            <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-black text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Schools Overview */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-gray-900">{trans.participatingSchoolsTitle}</h3>
          <button className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>{trans.addSchool}</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map(school => (
            <div key={school.id} className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-indigo-300 transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">{school.logo}</div>
                  <div>
                    <div className="font-black text-gray-900 text-lg">{school.name}</div>
                    <div className="text-sm text-gray-500 font-medium">{school.city}</div>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Settings className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-xl font-black text-gray-900">{school.students}</div>
                  <div className="text-xs text-gray-500 font-semibold">{trans.activeStudents}</div>
                </div>
                <div>
                  <div className="text-xl font-black text-green-600">{school.activeUsers}</div>
                  <div className="text-xs text-gray-500 font-semibold">{trans.active}</div>
                </div>
                <div>
                  <div className="text-xl font-black text-purple-600">{school.sessions}</div>
                  <div className="text-xs text-gray-500 font-semibold">{trans.sessions}</div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-600">{trans.engagement}</span>
                  <span className="text-sm font-bold text-green-600">{Math.round((school.activeUsers / school.students) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{width: `${(school.activeUsers / school.students) * 100}%`}}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contest Management */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-black mb-2">{trans.nationalContest}</h3>
            <p className="text-yellow-100 font-semibold">{trans.contestMgmtDesc}</p>
          </div>
          <Trophy className="w-16 h-16 opacity-30" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
            <div className="text-3xl font-black mb-1">1,245</div>
            <div className="text-sm text-yellow-100 font-semibold">{trans.participants}</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
            <div className="text-3xl font-black mb-1">156</div>
            <div className="text-sm text-yellow-100 font-semibold">{trans.daysRemaining}</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
            <div className="text-3xl font-black mb-1">1000 TND</div>
            <div className="text-sm text-yellow-100 font-semibold">{trans.prizeBudget}</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
            <button className="w-full py-2 bg-white text-orange-600 font-bold rounded-lg hover:bg-yellow-50 transition">
              {trans.manageContest}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Render based on current page
  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'landing' && <LandingPage />}
      
      {currentPage !== 'landing' && currentPage !== 'login' && <Navigation />}
      
      {currentPage === 'home' && userRole === 'student' && <StudentHomePage />}
      {currentPage === 'contest' && userRole === 'student' && <ContestPage />}
      {currentPage === 'admin_dashboard' && userRole === 'school_admin' && <SchoolAdminDashboard />}
      {currentPage === 'super_dashboard' && userRole === 'super_admin' && <SuperAdminDashboard />}

      {/* Role Switcher (for demo purposes) */}
      <div className="fixed bottom-6 right-6 bg-white rounded-xl shadow-2xl border-2 border-gray-200 p-4 z-50">
        <div className="text-xs font-bold text-gray-500 mb-2">DEMO MODE</div>
        <div className="space-y-2">
          <button onClick={() => { setUserRole('student'); setCurrentPage('home'); }} className={`block w-full px-4 py-2 text-left text-sm font-bold rounded-lg ${userRole === 'student' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            {language === 'en' ? 'Student' : 'Étudiant'}
          </button>
          <button onClick={() => { setUserRole('school_admin'); setCurrentPage('admin_dashboard'); }} className={`block w-full px-4 py-2 text-left text-sm font-bold rounded-lg ${userRole === 'school_admin' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            {language === 'en' ? 'School Admin' : 'Admin École'}
          </button>
          <button onClick={() => { setUserRole('super_admin'); setCurrentPage('super_dashboard'); }} className={`block w-full px-4 py-2 text-left text-sm font-bold rounded-lg ${userRole === 'super_admin' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
            Super Admin
          </button>
          <button onClick={() => setCurrentPage('landing')} className="block w-full px-4 py-2 text-left text-sm font-bold rounded-lg bg-gray-100 text-gray-700">
            Landing
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillSwapFinal;