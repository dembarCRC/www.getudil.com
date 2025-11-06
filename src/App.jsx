import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Plus, MapPin, Tag, Globe, LogOut, Menu, X, Heart, CheckCircle, XCircle, Info } from 'lucide-react';

const IgotsMarketplace = () => {
  const [lang, setLang] = useState('en');
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('browse');
  const [listings, setListings] = useState([
    {
      id: 1,
      title: 'iPhone 13 Pro',
      description: 'Excellent condition, includes charger',
      price: 650,
      category: 'electronics',
      type: 'product',
      location: 'San José',
      seller: 'demo@user.com',
      createdAt: new Date('2024-10-15')
    },
    {
      id: 2,
      title: 'Web Development Services',
      description: 'Full-stack development for small businesses',
      price: 50,
      category: 'services-pro',
      type: 'service',
      location: 'Remote',
      seller: 'dev@example.com',
      createdAt: new Date('2024-10-20')
    },
    {
      id: 3,
      title: 'Homemade Pizza Delivery',
      description: 'Fresh artisan pizza delivered to your door',
      price: 15,
      category: 'food',
      type: 'both',
      location: 'Heredia',
      seller: 'pizzachef@example.com',
      createdAt: new Date('2024-10-22')
    }
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedListing, setSelectedListing] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [userJoinDate] = useState(new Date());
  const [viewingUser, setViewingUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [sortBy, setSortBy] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [offers, setOffers] = useState([]);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [messageInputValue, setMessageInputValue] = useState('');
  const [vendorTier, setVendorTier] = useState('free');
  const [listingViews, setListingViews] = useState({});

  const translations = {
    en: {
      appName: 'igots.it',
      tagline: 'Get what you need, sell what you have',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      search: 'Search...',
      location: 'Location',
      category: 'Category',
      allCategories: 'All Categories',
      createListing: 'Create Listing',
      browse: 'Browse',
      myListings: 'My Listings',
      myProfile: 'My Profile',
      myFavorites: 'My Favorites',
      categories: {
        electronics: 'Electronics & Tech',
        home: 'Home & Garden',
        food: 'Food & Beverage',
        'services-pro': 'Professional Services',
        'services-personal': 'Personal Services',
        fashion: 'Fashion & Apparel',
        other: 'Other'
      },
      listingType: 'Listing Type',
      product: 'Product',
      service: 'Service',
      both: 'Product + Service',
      title: 'Title',
      description: 'Description',
      price: 'Price',
      submit: 'Post Listing',
      cancel: 'Cancel',
      viewDetails: 'View Details',
      contactSeller: 'Contact Seller',
      postedBy: 'Posted by',
      email: 'Email',
      password: 'Password',
      noListings: 'No listings found',
      emailPlaceholder: 'your@email.com',
      passwordPlaceholder: 'Your password',
      welcomeMsg: '👋 Welcome! Please login or register to create listings.',
      backToBrowse: '← Back to Browse',
      loginHint: '💡 Demo password: demo123',
      registerHint: '💡 Registration is open - use any email and password',
      editListing: 'Edit',
      deleteListing: 'Delete',
      noMyListings: 'You haven\'t created any listings yet',
      activeListings: 'Active Listings',
      totalListings: 'Total Listings',
      memberSince: 'Member since',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save Changes',
      confirmDelete: 'Are you sure you want to delete this listing?'
    },
    es: {
      appName: 'igots.it',
      tagline: 'Consigue lo que necesitas, vende lo que tienes',
      login: 'Iniciar Sesión',
      register: 'Registrarse',
      logout: 'Cerrar Sesión',
      search: 'Buscar...',
      location: 'Ubicación',
      category: 'Categoría',
      allCategories: 'Todas las Categorías',
      createListing: 'Crear Anuncio',
      browse: 'Explorar',
      myListings: 'Mis Anuncios',
      myProfile: 'Mi Perfil',
      myFavorites: 'Mis Favoritos',
      categories: {
        electronics: 'Electrónica y Tecnología',
        home: 'Hogar y Jardín',
        food: 'Comida y Bebida',
        'services-pro': 'Servicios Profesionales',
        'services-personal': 'Servicios Personales',
        fashion: 'Moda y Vestimenta',
        other: 'Otro'
      },
      listingType: 'Tipo de Anuncio',
      product: 'Producto',
      service: 'Servicio',
      both: 'Producto + Servicio',
      title: 'Título',
      description: 'Descripción',
      price: 'Precio',
      submit: 'Publicar Anuncio',
      cancel: 'Cancelar',
      viewDetails: 'Ver Detalles',
      contactSeller: 'Contactar Vendedor',
      postedBy: 'Publicado por',
      email: 'Correo Electrónico',
      password: 'Contraseña',
      noListings: 'No se encontraron anuncios',
      emailPlaceholder: 'tu@correo.com',
      passwordPlaceholder: 'Tu contraseña',
      welcomeMsg: '👋 ¡Bienvenido! Por favor inicia sesión o regístrate para crear anuncios.',
      backToBrowse: '← Volver a Explorar',
      loginHint: '💡 Contraseña demo: demo123',
      registerHint: '💡 Registro abierto - usa cualquier correo y contraseña',
      editListing: 'Editar',
      deleteListing: 'Eliminar',
      noMyListings: 'No has creado ningún anuncio todavía',
      activeListings: 'Anuncios Activos',
      totalListings: 'Total de Anuncios',
      memberSince: 'Miembro desde',
      edit: 'Editar',
      delete: 'Eliminar',
      save: 'Guardar Cambios',
      confirmDelete: '¿Estás seguro de que quieres eliminar este anuncio?',
      sellerProfile: 'Perfil del Vendedor',
      listingsBy: 'Anuncios de',
      backToListing: '← Volver al Anuncio',
      viewProfile: 'Ver Perfil del Vendedor',
      postedOn: 'Publicado',
      updatedOn: 'Actualizado',
      justNow: 'Justo ahora',
      minutesAgo: 'minutos atrás',
      hoursAgo: 'horas atrás',
      daysAgo: 'días atrás',
      weeksAgo: 'semanas atrás',
      monthsAgo: 'meses atrás',
      yearsAgo: 'años atrás',
      oneMinuteAgo: 'hace 1 minuto',
      oneHourAgo: 'hace 1 hora',
      oneDayAgo: 'hace 1 día',
      oneWeekAgo: 'hace 1 semana',
      oneMonthAgo: 'hace 1 mes',
      oneYearAgo: 'hace 1 año',
      addToFavorites: 'Agregar a Favoritos',
      removeFromFavorites: 'Quitar de Favoritos',
      noFavorites: 'No has agregado ningún anuncio a favoritos',
      favoriteAdded: '¡Agregado a favoritos!',
      favoriteRemoved: 'Eliminado de favoritos',
      listingCreated: '¡Anuncio creado exitosamente!',
      listingUpdated: '¡Anuncio actualizado exitosamente!',
      listingDeleted: '¡Anuncio eliminado exitosamente!',
      loginSuccess: '¡Bienvenido de nuevo!',
      registerSuccess: '¡Cuenta creada exitosamente!',
      logoutSuccess: '¡Sesión cerrada exitosamente!',
      sortBy: 'Ordenar por',
      newest: 'Más Recientes',
      oldest: 'Más Antiguos',
      priceLowHigh: 'Precio: Menor a Mayor',
      priceHighLow: 'Precio: Mayor a Menor',
      priceRange: 'Rango de Precio',
      minPrice: 'Mín',
      maxPrice: 'Máx',
      applyFilters: 'Aplicar',
      clearFilters: 'Limpiar Filtros',
      makeOffer: 'Hacer Oferta',
      yourOffer: 'Tu Oferta',
      offerMessage: 'Mensaje (opcional)',
      sendOffer: 'Enviar Oferta',
      cancelOffer: 'Cancelar',
      listingPrice: 'Precio de Lista',
      offers: 'Ofertas',
      myOffers: 'Mis Ofertas',
      receivedOffers: 'Ofertas Recibidas',
      sentOffers: 'Ofertas Enviadas',
      offerSent: '¡Oferta enviada exitosamente!',
      offerAccepted: '¡Oferta aceptada!',
      offerRejected: 'Oferta rechazada',
      offerCountered: '¡Contraoferta enviada!',
      acceptOffer: 'Aceptar',
      rejectOffer: 'Rechazar',
      counterOffer: 'Contraofertar',
      pending: 'Pendiente',
      accepted: 'Aceptada',
      rejected: 'Rechazada',
      countered: 'Contraofertada',
      noOffers: 'No hay ofertas todavía',
      from: 'De',
      to: 'Para',
      for: 'por',
      viewOffers: 'Ver Ofertas',
      messages: 'Mensajes',
      myMessages: 'Mis Mensajes',
      sendMessage: 'Enviar Mensaje',
      typeMessage: 'Escribe tu mensaje...',
      noMessages: 'No hay mensajes todavía',
      messageSent: '¡Mensaje enviado!',
      startConversation: 'Inicia una conversación sobre este anuncio',
      conversations: 'Conversaciones',
      newMessage: 'Nuevo Mensaje',
      about: 'Sobre',
      showingResults: 'Mostrando',
      of: 'de',
      results: 'anuncios',
      shareLink: 'Compartir',
      linkCopied: '¡Enlace copiado al portapapeles!',
      copyLink: 'Copiar Enlace',
      dashboard: 'Panel',
      analytics: 'Analíticas',
      thisMonth: 'Este Mes',
      revenue: 'Ingresos',
      orders: 'Pedidos',
      views: 'Vistas',
      conversion: 'Tasa de Conversión',
      activeListings: 'Anuncios Activos',
      unreadMessages: 'Mensajes No Leídos',
      pendingOffers: 'Ofertas Pendientes',
      membership: 'Membresía',
      currentPlan: 'Plan Actual',
      upgradePlan: 'Mejorar Plan',
      free: 'Gratis',
      starter: 'Inicial',
      pro: 'Pro',
      elite: 'Elite',
      perMonth: '/mes',
      features: 'Características',
      upgradeNow: 'Mejorar Ahora',
      comingSoon: 'Próximamente',
      maxListings: 'Máximo de Anuncios',
      photosPerListing: 'Fotos por Anuncio',
      commissionRate: 'Tasa de Comisión',
      support: 'Soporte',
      inventoryManagement: 'Gestión de Inventario',
      topPerforming: 'Anuncios Destacados',
      recentActivity: 'Actividad Reciente',
      choosePlan: 'Elige Tu Plan',
      monthlyBilling: 'Facturación Mensual',
      selectPlan: 'Seleccionar Plan',
      currentPlanBadge: 'Plan Actual',
      mostPopular: 'Más Popular',
      bestValue: 'Mejor Valor',
      unlimited: 'Ilimitado',
      email: 'Correo',
      priority: 'Prioritario',
      phone: 'Teléfono',
      dedicated: 'Dedicado',
      featuredListings: 'Anuncios Destacados',
      advancedAnalytics: 'Analíticas Avanzadas',
      apiAccess: 'Acceso API',
      autoRestock: 'Alertas de Reabastecimiento',
      perWeek: 'por semana',
      perDay: 'por día',
      createBundle: 'Crear Paquete',
      bundleBuilder: 'Constructor de Paquetes',
      baseProduct: 'Producto/Servicio Base',
      addServices: 'Agregar Servicios',
      bundlePrice: 'Precio del Paquete',
      totalPrice: 'Precio Total',
      savings: 'Ahorros',
      addService: 'Agregar Servicio',
      removeService: 'Quitar',
      serviceName: 'Nombre del Servicio',
      servicePrice: 'Precio del Servicio',
      bundleDescription: 'Descripción del Paquete',
      bundleTitle: 'Título del Paquete',
      availableAsBundle: 'Disponible como Paquete',
      viewBundle: 'Ver Paquete',
      bundleIncludes: 'Este paquete incluye',
      youSave: 'Ahorras',
      bundleDiscount: 'Descuento del Paquete',
      separatePrice: 'Si se compra por separado',
      bundledPrice: 'Precio en Paquete',
      showingResults: 'Showing',
      of: 'of',
      results: 'listings',
      shareLink: 'Share',
      linkCopied: 'Link copied to clipboard!',
      copyLink: 'Copy Link'
    }
  };

  const t = useMemo(() => translations[lang], [lang]);

  const [newListing, setNewListing] = useState({
    title: '',
    description: '',
    price: '',
    category: 'electronics',
    type: 'product',
    location: '',
    bundledServices: []
  });

  const [authForm, setAuthForm] = useState({
    email: '',
    password: ''
  });

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || listing.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || listing.category === categoryFilter;
    const matchesMinPrice = !minPrice || listing.price >= parseFloat(minPrice);
    const matchesMaxPrice = !maxPrice || listing.price <= parseFloat(maxPrice);
    return matchesSearch && matchesLocation && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    switch(sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'priceLowHigh':
        return a.price - b.price;
      case 'priceHighLow':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const handleLogin = () => {
    if (authForm.email && authForm.password) {
      // Mock authentication - accept any email with password "demo123"
      if (authForm.password === 'demo123') {
        setCurrentUser({ email: authForm.email });
        setAuthForm({ email: '', password: '' });
        setView('browse');
        showToast(t.loginSuccess, 'success');
      } else {
        alert(lang === 'en' 
          ? 'Invalid password. Use "demo123" for testing.' 
          : 'Contraseña incorrecta. Usa "demo123" para probar.');
      }
    }
  };

  const handleRegister = () => {
    if (authForm.email && authForm.password) {
      // Mock registration - accept any email/password
      setCurrentUser({ email: authForm.email });
      setAuthForm({ email: '', password: '' });
      setView('browse');
      showToast(t.registerSuccess, 'success');
    }
  };

  const handleCreateListing = () => {
    if (newListing.title && newListing.description && newListing.price && newListing.location) {
      const listing = {
        ...newListing,
        id: listings.length + 1,
        seller: currentUser.email,
        createdAt: new Date(),
        price: parseFloat(newListing.price)
      };
      setListings([listing, ...listings]);
      setNewListing({
        title: '',
        description: '',
        price: '',
        category: 'electronics',
        type: 'product',
        location: '',
        bundledServices: []
      });
      setView('myListings');
      showToast(t.listingCreated, 'success');
    }
  };

  const handleUpdateListing = () => {
    if (editingListing.title && editingListing.description && editingListing.price && editingListing.location) {
      setListings(listings.map(listing => 
        listing.id === editingListing.id ? {
          ...editingListing,
          price: parseFloat(editingListing.price),
          updatedAt: new Date()
        } : listing
      ));
      setEditingListing(null);
      setView('myListings');
      showToast(t.listingUpdated, 'success');
    }
  };

  const handleDeleteListing = (id) => {
    if (window.confirm(t.confirmDelete)) {
      setListings(listings.filter(listing => listing.id !== id));
      showToast(t.listingDeleted, 'success');
    }
  };

  const myListings = listings.filter(listing => listing.seller === currentUser?.email);

  const getUserListings = (email) => {
    return listings.filter(listing => listing.seller === email);
  };

  const toggleFavorite = (listingId) => {
    if (favorites.includes(listingId)) {
      setFavorites(favorites.filter(id => id !== listingId));
      showToast(t.favoriteRemoved, 'info');
    } else {
      setFavorites([...favorites, listingId]);
      showToast(t.favoriteAdded, 'success');
    }
  };

  const isFavorite = (listingId) => {
    return favorites.includes(listingId);
  };

  const favoriteListings = listings.filter(listing => favorites.includes(listing.id));

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setCategoryFilter('all');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
    showToast(t.clearFilters, 'info');
  };

  const hasActiveFilters = searchTerm || locationFilter || categoryFilter !== 'all' || minPrice || maxPrice;

  const handleSendOffer = (listingId) => {
    if (!offerAmount || parseFloat(offerAmount) <= 0) return;
    
    const offer = {
      id: offers.length + 1,
      listingId,
      fromUser: currentUser.email,
      toUser: listings.find(l => l.id === listingId).seller,
      amount: parseFloat(offerAmount),
      message: offerMessage,
      status: 'pending',
      createdAt: new Date(),
      isCounterOffer: false
    };
    
    setOffers([...offers, offer]);
    setShowOfferModal(false);
    setOfferAmount('');
    setOfferMessage('');
    showToast(t.offerSent, 'success');
  };

  const handleAcceptOffer = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId ? { ...offer, status: 'accepted' } : offer
    ));
    showToast(t.offerAccepted, 'success');
  };

  const handleRejectOffer = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId ? { ...offer, status: 'rejected' } : offer
    ));
    showToast(t.offerRejected, 'info');
  };

  const handleCounterOffer = (originalOfferId, newAmount) => {
    const originalOffer = offers.find(o => o.id === originalOfferId);
    const counterOffer = {
      id: offers.length + 1,
      listingId: originalOffer.listingId,
      fromUser: originalOffer.toUser,
      toUser: originalOffer.fromUser,
      amount: parseFloat(newAmount),
      message: '',
      status: 'pending',
      createdAt: new Date(),
      isCounterOffer: true,
      originalOfferId: originalOfferId
    };
    
    setOffers([
      ...offers.map(o => o.id === originalOfferId ? { ...o, status: 'countered' } : o),
      counterOffer
    ]);
    showToast(t.offerCountered, 'success');
  };

  const getListingOffers = (listingId) => {
    return offers.filter(o => o.listingId === listingId);
  };

  const getMyReceivedOffers = () => {
    return offers.filter(o => o.toUser === currentUser?.email && o.status === 'pending');
  };

  const getMySentOffers = () => {
    return offers.filter(o => o.fromUser === currentUser?.email);
  };

  const handleSendMessage = useCallback((recipientEmail, listingId, messageContent) => {
    if (!messageContent || !messageContent.trim()) return;

    const message = {
      id: Date.now(),
      fromUser: currentUser.email,
      toUser: recipientEmail,
      listingId: listingId,
      text: messageContent.trim(),
      createdAt: new Date(),
      read: false
    };

    setMessages(prev => [...prev, message]);
    showToast(t.messageSent, 'success');
  }, [currentUser, t]);

  const getConversations = () => {
    if (!currentUser) return [];
    
    const userMessages = messages.filter(m => 
      m.fromUser === currentUser.email || m.toUser === currentUser.email
    );

    const convMap = new Map();
    
    userMessages.forEach(msg => {
      const otherUser = msg.fromUser === currentUser.email ? msg.toUser : msg.fromUser;
      const key = `${msg.listingId}-${otherUser}`;
      
      if (!convMap.has(key) || new Date(msg.createdAt) > new Date(convMap.get(key).lastMessage.createdAt)) {
        convMap.set(key, {
          listingId: msg.listingId,
          otherUser: otherUser,
          lastMessage: msg,
          unreadCount: userMessages.filter(m => 
            m.toUser === currentUser.email && 
            m.fromUser === otherUser && 
            m.listingId === msg.listingId && 
            !m.read
          ).length
        });
      }
    });

    return Array.from(convMap.values()).sort((a, b) => 
      new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt)
    );
  };

  const getConversationMessages = (listingId, otherUser) => {
    return messages
      .filter(m => 
        m.listingId === listingId &&
        ((m.fromUser === currentUser.email && m.toUser === otherUser) ||
         (m.fromUser === otherUser && m.toUser === currentUser.email))
      )
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  };

  const getUnreadCount = () => {
    return messages.filter(m => m.toUser === currentUser?.email && !m.read).length;
  };

  const handleShareListing = (listingId, listingTitle) => {
    const url = `${window.location.origin}?listing=${listingId}`;
    navigator.clipboard.writeText(url).then(() => {
      showToast(t.linkCopied, 'success');
    }).catch(() => {
      showToast('Could not copy link', 'error');
    });
  };

  // Track listing views
  const trackView = (listingId) => {
    setListingViews(prev => ({
      ...prev,
      [listingId]: (prev[listingId] || 0) + 1
    }));
  };

  // Get vendor statistics
  const getVendorStats = () => {
    const vendorListings = myListings;
    const totalViews = vendorListings.reduce((sum, listing) => sum + (listingViews[listing.id] || 0), 0);
    const acceptedOffers = offers.filter(o => o.status === 'accepted' && vendorListings.some(l => l.id === o.listingId));
    const totalRevenue = acceptedOffers.reduce((sum, offer) => sum + offer.amount, 0);
    
    return {
      activeListings: vendorListings.length,
      totalViews,
      orders: acceptedOffers.length,
      revenue: totalRevenue,
      conversion: totalViews > 0 ? ((acceptedOffers.length / totalViews) * 100).toFixed(1) : 0,
      unreadMessages: getUnreadCount(),
      pendingOffers: getMyReceivedOffers().length
    };
  };

  const getTierLimits = (tier) => {
    const limits = {
      free: { listings: 5, photos: 3, commission: 5, support: 'Email' },
      starter: { listings: 25, photos: 10, commission: 4, support: 'Priority' },
      pro: { listings: 100, photos: 20, commission: 3, support: 'Phone' },
      elite: { listings: 999, photos: 50, commission: 2, support: 'Dedicated' }
    };
    return limits[tier] || limits.free;
  };

  const addBundleService = (serviceName, servicePrice) => {
    if (!serviceName || !servicePrice || parseFloat(servicePrice) <= 0) return;
    
    const newService = {
      id: Date.now(),
      name: serviceName,
      price: parseFloat(servicePrice)
    };
    
    if (editingListing) {
      setEditingListing({
        ...editingListing,
        bundledServices: [...(editingListing.bundledServices || []), newService]
      });
    } else {
      setNewListing({
        ...newListing,
        bundledServices: [...newListing.bundledServices, newService]
      });
    }
  };

  const removeBundleService = (serviceId) => {
    if (editingListing) {
      setEditingListing({
        ...editingListing,
        bundledServices: editingListing.bundledServices.filter(s => s.id !== serviceId)
      });
    } else {
      setNewListing({
        ...newListing,
        bundledServices: newListing.bundledServices.filter(s => s.id !== serviceId)
      });
    }
  };

  const calculateBundleTotal = (listing) => {
    const basePrice = parseFloat(listing.price) || 0;
    const servicesTotal = (listing.bundledServices || []).reduce((sum, s) => sum + s.price, 0);
    return basePrice + servicesTotal;
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diffInSeconds = Math.floor((now - past) / 1000);
    
    if (diffInSeconds < 60) return t.justNow;
    
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes === 1) return t.oneMinuteAgo;
    if (diffInMinutes < 60) return `${diffInMinutes} ${t.minutesAgo}`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours === 1) return t.oneHourAgo;
    if (diffInHours < 24) return `${diffInHours} ${t.hoursAgo}`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return t.oneDayAgo;
    if (diffInDays < 7) return `${diffInDays} ${t.daysAgo}`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks === 1) return t.oneWeekAgo;
    if (diffInWeeks < 4) return `${diffInWeeks} ${t.weeksAgo}`;
    
    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths === 1) return t.oneMonthAgo;
    if (diffInMonths < 12) return `${diffInMonths} ${t.monthsAgo}`;
    
    const diffInYears = Math.floor(diffInDays / 365);
    if (diffInYears === 1) return t.oneYearAgo;
    return `${diffInYears} ${t.yearsAgo}`;
  };

  const getCategoryColor = (category) => {
    const colors = {
      electronics: 'bg-blue-100',
      home: 'bg-green-100',
      food: 'bg-orange-100',
      'services-pro': 'bg-purple-100',
      'services-personal': 'bg-pink-100',
      fashion: 'bg-red-100',
      other: 'bg-gray-100'
    };
    return colors[category] || 'bg-gray-100';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      electronics: '📱',
      home: '🏠',
      food: '🍕',
      'services-pro': '💼',
      'services-personal': '✨',
      fashion: '👕',
      other: '📦'
    };
    return icons[category] || '📦';
  };

  const ToastContainer = () => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg min-w-64 transition-all duration-300 ease-in-out ${
            toast.type === 'success' ? 'bg-green-500 text-white' :
            toast.type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
          }`}
          style={{
            animation: 'slideInRight 0.3s ease-out'
          }}
        >
          {toast.type === 'success' && <CheckCircle size={20} />}
          {toast.type === 'error' && <XCircle size={20} />}
          {toast.type === 'info' && <Info size={20} />}
          <span className="font-medium">{toast.message}</span>
        </div>
      ))}
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );

  const OfferModal = ({ listing, onClose }) => {
    const [localOfferAmount, setLocalOfferAmount] = useState('');
    const [localOfferMessage, setLocalOfferMessage] = useState('');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <h2 className="text-2xl font-bold mb-4">{t.makeOffer}</h2>
          
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-1">{t.listingPrice}</p>
            <p className="text-2xl font-bold text-gray-800">${listing.price}</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">{t.yourOffer} ($)</label>
            <input
              type="number"
              step="0.01"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={localOfferAmount}
              onChange={(e) => setLocalOfferAmount(e.target.value)}
              placeholder="0.00"
              autoFocus
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">{t.offerMessage}</label>
            <textarea
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              rows="3"
              value={localOfferMessage}
              onChange={(e) => setLocalOfferMessage(e.target.value)}
              placeholder={lang === 'en' ? 'Add a message to your offer...' : 'Agrega un mensaje a tu oferta...'}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setOfferAmount(localOfferAmount);
                setOfferMessage(localOfferMessage);
                handleSendOffer(listing.id);
                onClose();
              }}
              disabled={!localOfferAmount || parseFloat(localOfferAmount) <= 0}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {t.sendOffer}
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              {t.cancelOffer}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const MessageModal = ({ listing, recipientEmail, onClose }) => {
    const [localMessage, setLocalMessage] = useState('');
    
    const conversationMessages = useMemo(() => {
      return messages
        .filter(m => 
          m.listingId === listing.id &&
          ((m.fromUser === currentUser.email && m.toUser === recipientEmail) ||
           (m.fromUser === recipientEmail && m.toUser === currentUser.email))
        )
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }, [messages, listing.id, recipientEmail]);

    const handleSend = useCallback(() => {
      if (localMessage.trim()) {
        handleSendMessage(recipientEmail, listing.id, localMessage);
        setLocalMessage('');
      }
    }, [localMessage, recipientEmail, listing.id]);

    const handleKeyDown = useCallback((e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    }, [handleSend]);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
          <div className="p-4 border-b flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold">{listing.title}</h2>
              <p className="text-sm text-gray-600">{t.to}: {recipientEmail}</p>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {conversationMessages.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>{t.startConversation}</p>
              </div>
            ) : (
              conversationMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.fromUser === currentUser.email ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-2 rounded-lg ${
                      msg.fromUser === currentUser.email
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${
                      msg.fromUser === currentUser.email ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {getTimeAgo(msg.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder={t.typeMessage}
                value={localMessage}
                onChange={(e) => setLocalMessage(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                onClick={handleSend}
                disabled={!localMessage.trim()}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {t.sendMessage}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AuthView = ({ mode }) => (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {mode === 'login' ? t.login : t.register}
      </h2>
      {mode === 'login' && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800 text-center">
          {t.loginHint}
        </div>
      )}
      {mode === 'register' && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800 text-center">
          {t.registerHint}
        </div>
      )}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">{t.email}</label>
          <input
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={authForm.email}
            onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
            placeholder={t.emailPlaceholder}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.password}</label>
          <input
            type="password"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={authForm.password}
            onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
            placeholder={t.passwordPlaceholder}
          />
        </div>
        <button
          onClick={mode === 'login' ? handleLogin : handleRegister}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {mode === 'login' ? t.login : t.register}
        </button>
      </div>
    </div>
  );

  const CreateListingView = () => (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">{editingListing ? t.edit : t.createListing}</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">{t.listingType}</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={editingListing ? editingListing.type : newListing.type}
            onChange={(e) => editingListing 
              ? setEditingListing({...editingListing, type: e.target.value})
              : setNewListing({...newListing, type: e.target.value})}
          >
            <option value="product">{t.product}</option>
            <option value="service">{t.service}</option>
            <option value="both">{t.both}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.category}</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={editingListing ? editingListing.category : newListing.category}
            onChange={(e) => editingListing
              ? setEditingListing({...editingListing, category: e.target.value})
              : setNewListing({...newListing, category: e.target.value})}
          >
            {Object.keys(t.categories).map(key => (
              <option key={key} value={key}>{t.categories[key]}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.title}</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={editingListing ? editingListing.title : newListing.title}
            onChange={(e) => editingListing
              ? setEditingListing({...editingListing, title: e.target.value})
              : setNewListing({...newListing, title: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.description}</label>
          <textarea
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            rows="4"
            value={editingListing ? editingListing.description : newListing.description}
            onChange={(e) => editingListing
              ? setEditingListing({...editingListing, description: e.target.value})
              : setNewListing({...newListing, description: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.price} ($)</label>
          <input
            type="number"
            step="0.01"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={editingListing ? editingListing.price : newListing.price}
            onChange={(e) => editingListing
              ? setEditingListing({...editingListing, price: e.target.value})
              : setNewListing({...newListing, price: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.location}</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={editingListing ? editingListing.location : newListing.location}
            onChange={(e) => editingListing
              ? setEditingListing({...editingListing, location: e.target.value})
              : setNewListing({...newListing, location: e.target.value})}
            placeholder="San José, Heredia, etc."
          />
        </div>
        <div className="flex gap-4">
          <button
            onClick={editingListing ? handleUpdateListing : handleCreateListing}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {editingListing ? t.save : t.submit}
          </button>
          <button
            onClick={() => {
              setEditingListing(null);
              setView(editingListing ? 'myListings' : 'browse');
            }}
            className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            {t.cancel}
          </button>
        </div>
      </div>
    </div>
  );

  const ListingDetail = ({ listing }) => (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
      <button
        onClick={() => setSelectedListing(null)}
        className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
      >
        {t.backToBrowse}
      </button>
      
      {/* Image Placeholder */}
      <div className={`w-full h-64 md:h-96 ${getCategoryColor(listing.category)} rounded-lg mb-6 flex items-center justify-center relative`}>
        <div className="text-center">
          <div className="text-6xl mb-2">{getCategoryIcon(listing.category)}</div>
          <p className="text-gray-500 text-sm">Image placeholder</p>
        </div>
        {currentUser && (
          <button
            onClick={() => toggleFavorite(listing.id)}
            className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition"
          >
            <Heart 
              size={24} 
              className={isFavorite(listing.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
          </button>
        )}
      </div>

      <div className="border-b pb-4 mb-4">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-3xl font-bold flex-1">{listing.title}</h1>
          <div className="flex gap-2 ml-4">
            {currentUser && (
              <button
                onClick={() => toggleFavorite(listing.id)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
                title={isFavorite(listing.id) ? t.removeFromFavorites : t.addToFavorites}
              >
                <Heart 
                  size={28} 
                  className={isFavorite(listing.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
                />
              </button>
            )}
            <button
              onClick={() => handleShareListing(listing.id, listing.title)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
              title={t.shareLink}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
          <span className="flex items-center gap-1">
            <Tag size={16} />
            {t.categories[listing.category]}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {listing.location}
          </span>
          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
            {listing.type === 'product' ? t.product : listing.type === 'service' ? t.service : t.both}
          </span>
        </div>
        <p className="text-xs text-gray-500">
          {t.postedOn} {getTimeAgo(listing.createdAt)}
          {listing.updatedAt && ` • ${t.updatedOn} ${getTimeAgo(listing.updatedAt)}`}
        </p>
      </div>
      <div className="mb-6">
        <p className="text-2xl font-bold text-blue-600 mb-4">${listing.price}</p>
        <p className="text-gray-700 leading-relaxed">{listing.description}</p>
      </div>
      <div className="border-t pt-4">
        <p className="text-sm text-gray-600 mb-3">
          {t.postedBy}: 
          <button 
            onClick={() => setViewingUser(listing.seller)}
            className="ml-1 text-blue-600 hover:text-blue-800 font-medium hover:underline"
          >
            {listing.seller}
          </button>
        </p>
        <div className="flex gap-3 mb-4">
          {currentUser && currentUser.email !== listing.seller && (
            <>
              <button 
                onClick={() => {
                  setSelectedListing(listing);
                  setShowOfferModal(true);
                }}
                className="flex-1 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
              >
                {t.makeOffer}
              </button>
              <button 
                onClick={() => {
                  setSelectedConversation({ listing, recipientEmail: listing.seller });
                  setShowMessageModal(true);
                }}
                className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {t.contactSeller}
              </button>
            </>
          )}
          {(!currentUser || currentUser.email === listing.seller) && (
            <button 
              onClick={() => {
                if (!currentUser) {
                  setView('login');
                } else {
                  setViewingUser(listing.seller);
                }
              }}
              className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {currentUser ? t.viewProfile : t.login}
            </button>
          )}
          {currentUser && currentUser.email !== listing.seller && (
            <button 
              onClick={() => setViewingUser(listing.seller)}
              className="flex-1 bg-gray-100 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              {t.viewProfile}
            </button>
          )}
        </div>

        {/* Show offers for this listing */}
        {currentUser && getListingOffers(listing.id).length > 0 && (
          <div className="border-t pt-4 mt-4">
            <h3 className="font-bold mb-3">{t.offers}</h3>
            <div className="space-y-2">
              {getListingOffers(listing.id).map(offer => (
                <div key={offer.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-lg">${offer.amount}</p>
                      <p className="text-xs text-gray-500">
                        {t.from} {offer.fromUser} • {getTimeAgo(offer.createdAt)}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      offer.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                      offer.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {t[offer.status]}
                    </span>
                  </div>
                  {offer.message && (
                    <p className="text-sm text-gray-600 mb-2">{offer.message}</p>
                  )}
                  {currentUser.email === listing.seller && offer.status === 'pending' && (
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleAcceptOffer(offer.id)}
                        className="flex-1 bg-green-600 text-white text-sm py-1 rounded hover:bg-green-700 transition"
                      >
                        {t.acceptOffer}
                      </button>
                      <button
                        onClick={() => {
                          const counter = prompt(t.yourOffer + ':');
                          if (counter) handleCounterOffer(offer.id, counter);
                        }}
                        className="flex-1 bg-blue-600 text-white text-sm py-1 rounded hover:bg-blue-700 transition"
                      >
                        {t.counterOffer}
                      </button>
                      <button
                        onClick={() => handleRejectOffer(offer.id)}
                        className="flex-1 bg-red-600 text-white text-sm py-1 rounded hover:bg-red-700 transition"
                      >
                        {t.rejectOffer}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const MyListingsView = () => (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t.myProfile}</h1>
            <p className="text-gray-600">{currentUser?.email}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">{t.memberSince}</p>
            <p className="text-sm font-medium">{userJoinDate.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600 font-medium">{t.activeListings}</p>
            <p className="text-3xl font-bold text-blue-700">{myListings.length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600 font-medium">{t.totalListings}</p>
            <p className="text-3xl font-bold text-green-700">{myListings.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">{t.myListings}</h2>
        
        {myListings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">{t.noMyListings}</p>
            <button
              onClick={() => setView('create')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
            >
              <Plus size={20} />
              {t.createListing}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {myListings.map(listing => (
              <div key={listing.id} className="border rounded-lg p-4 hover:shadow-md transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{listing.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{listing.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Tag size={14} />
                        {t.categories[listing.category]}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {listing.location}
                      </span>
                      <span className="font-bold text-blue-600">${listing.price}</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        {listing.type === 'product' ? t.product : listing.type === 'service' ? t.service : t.both}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      {t.postedOn} {getTimeAgo(listing.createdAt)}
                      {listing.updatedAt && ` • ${t.updatedOn} ${getTimeAgo(listing.updatedAt)}`}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => {
                        setEditingListing(listing);
                        setView('create');
                      }}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-sm"
                    >
                      {t.edit}
                    </button>
                    <button
                      onClick={() => handleDeleteListing(listing.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-sm"
                    >
                      {t.delete}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const UserProfileView = ({ userEmail }) => {
    const userListings = getUserListings(userEmail);
    const isOwnProfile = currentUser?.email === userEmail;

    return (
      <div className="max-w-6xl mx-auto mt-8">
        <button
          onClick={() => setViewingUser(null)}
          className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          {selectedListing ? t.backToListing : t.backToBrowse}
        </button>

        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {isOwnProfile ? t.myProfile : t.sellerProfile}
              </h1>
              <p className="text-gray-600">{userEmail}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">{t.memberSince}</p>
              <p className="text-sm font-medium">{userJoinDate.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-600 font-medium">{t.activeListings}</p>
              <p className="text-3xl font-bold text-blue-700">{userListings.length}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-600 font-medium">{t.totalListings}</p>
              <p className="text-3xl font-bold text-green-700">{userListings.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6">{t.listingsBy} {userEmail}</h2>
          
          {userListings.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              {t.noListings}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userListings.map(listing => (
                <div key={listing.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 border">
                  <div className="mb-3">
                    <h3 className="text-xl font-bold mb-2">{listing.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{listing.description}</p>
                  </div>
                  <div className="mb-3">
                    <p className="text-2xl font-bold text-blue-600">${listing.price}</p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {listing.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag size={14} />
                      {t.categories[listing.category]}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedListing(listing);
                      setViewingUser(null);
                    }}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    {t.viewDetails}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const MyFavoritesView = () => (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
        <h1 className="text-3xl font-bold mb-2">{t.myFavorites}</h1>
        <p className="text-gray-600">{favoriteListings.length} {favoriteListings.length === 1 ? 'listing' : 'listings'}</p>
      </div>

      {favoriteListings.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-lg text-center">
          <Heart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">{t.noFavorites}</p>
          <button
            onClick={() => setView('browse')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {t.browse}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteListings.map(listing => (
            <div key={listing.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              {/* Image Placeholder */}
              <div className={`w-full h-48 ${getCategoryColor(listing.category)} flex items-center justify-center relative`}>
                <div className="text-5xl">{getCategoryIcon(listing.category)}</div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(listing.id);
                  }}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition"
                >
                  <Heart 
                    size={20} 
                    className="fill-red-500 text-red-500"
                  />
                </button>
              </div>
              
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="text-xl font-bold mb-2">{listing.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{listing.description}</p>
                </div>
                <div className="mb-3">
                  <p className="text-2xl font-bold text-blue-600">${listing.price}</p>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {listing.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag size={14} />
                    {t.categories[listing.category]}
                  </span>
                </div>
                <div className="mb-3 text-xs text-gray-500">
                  {t.postedBy}:{' '}
                  <button
                    onClick={() => setViewingUser(listing.seller)}
                    className="text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    {listing.seller}
                  </button>
                  <span className="mx-1">•</span>
                  <span className="text-gray-400">{getTimeAgo(listing.createdAt)}</span>
                </div>
                <button
                  onClick={() => setSelectedListing(listing)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  {t.viewDetails}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const MyOffersView = () => {
    const receivedOffers = getMyReceivedOffers();
    const sentOffers = getMySentOffers();

    return (
      <div className="max-w-6xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h1 className="text-3xl font-bold">{t.myOffers}</h1>
        </div>

        {/* Received Offers */}
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            {t.receivedOffers}
            {receivedOffers.length > 0 && (
              <span className="bg-orange-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center">
                {receivedOffers.length}
              </span>
            )}
          </h2>
          
          {receivedOffers.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">{t.noOffers}</p>
          ) : (
            <div className="space-y-4">
              {receivedOffers.map(offer => {
                const listing = listings.find(l => l.id === offer.listingId);
                return (
                  <div key={offer.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{listing?.title}</h3>
                        <p className="text-sm text-gray-600">
                          {t.listingPrice}: ${listing?.price}
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        offer.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {t[offer.status]}
                      </span>
                    </div>
                    
                    <div className="bg-blue-50 p-3 rounded mb-3">
                      <p className="text-2xl font-bold text-blue-700">${offer.amount}</p>
                      <p className="text-xs text-gray-600">
                        {t.from} {offer.fromUser} • {getTimeAgo(offer.createdAt)}
                      </p>
                      {offer.message && (
                        <p className="text-sm mt-2">{offer.message}</p>
                      )}
                    </div>

                    {offer.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAcceptOffer(offer.id)}
                          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                        >
                          {t.acceptOffer}
                        </button>
                        <button
                          onClick={() => {
                            const counter = prompt(t.yourOffer + ':');
                            if (counter && parseFloat(counter) > 0) handleCounterOffer(offer.id, counter);
                          }}
                          className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                          {t.counterOffer}
                        </button>
                        <button
                          onClick={() => handleRejectOffer(offer.id)}
                          className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                        >
                          {t.rejectOffer}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sent Offers */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">{t.sentOffers}</h2>
          
          {sentOffers.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">{t.noOffers}</p>
          ) : (
            <div className="space-y-4">
              {sentOffers.map(offer => {
                const listing = listings.find(l => l.id === offer.listingId);
                return (
                  <div key={offer.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{listing?.title}</h3>
                        <p className="text-sm text-gray-600">
                          {t.to} {offer.toUser}
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        offer.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                        offer.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {t[offer.status]}
                      </span>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="text-xl font-bold">${offer.amount}</p>
                      <p className="text-xs text-gray-600">{getTimeAgo(offer.createdAt)}</p>
                      {offer.message && (
                        <p className="text-sm mt-2">{offer.message}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const MembershipPage = () => {
    const tiers = [
      {
        id: 'free',
        name: t.free,
        price: 0,
        popular: false,
        features: [
          { text: `5 ${t.maxListings}`, included: true },
          { text: `3 ${t.photosPerListing}`, included: true },
          { text: `5% ${t.commissionRate}`, included: true },
          { text: `${t.email} ${t.support}`, included: true },
          { text: t.inventoryManagement, included: false },
          { text: t.featuredListings, included: false },
          { text: t.advancedAnalytics, included: false },
          { text: t.apiAccess, included: false }
        ]
      },
      {
        id: 'starter',
        name: t.starter,
        price: 9,
        popular: true,
        badge: t.mostPopular,
        features: [
          { text: `25 ${t.maxListings}`, included: true },
          { text: `10 ${t.photosPerListing}`, included: true },
          { text: `4% ${t.commissionRate}`, included: true },
          { text: `${t.priority} ${t.support}`, included: true },
          { text: t.inventoryManagement, included: true },
          { text: `1 ${t.featuredListings} ${t.perWeek}`, included: true },
          { text: t.advancedAnalytics, included: true },
          { text: t.apiAccess, included: false }
        ]
      },
      {
        id: 'pro',
        name: t.pro,
        price: 29,
        popular: false,
        badge: t.bestValue,
        features: [
          { text: `100 ${t.maxListings}`, included: true },
          { text: `20 ${t.photosPerListing}`, included: true },
          { text: `3% ${t.commissionRate}`, included: true },
          { text: `${t.phone} ${t.support}`, included: true },
          { text: t.inventoryManagement, included: true },
          { text: `3 ${t.featuredListings} ${t.perWeek}`, included: true },
          { text: t.advancedAnalytics, included: true },
          { text: t.autoRestock, included: true }
        ]
      },
      {
        id: 'elite',
        name: t.elite,
        price: 99,
        popular: false,
        features: [
          { text: `${t.unlimited} ${t.maxListings}`, included: true },
          { text: `50 ${t.photosPerListing}`, included: true },
          { text: `2% ${t.commissionRate}`, included: true },
          { text: `${t.dedicated} ${t.support}`, included: true },
          { text: t.inventoryManagement, included: true },
          { text: `${t.featuredListings} ${t.perDay}`, included: true },
          { text: t.advancedAnalytics, included: true },
          { text: t.apiAccess, included: true }
        ]
      }
    ];

    return (
      <div className="max-w-7xl mx-auto mt-8 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">{t.choosePlan}</h1>
          <p className="text-xl text-gray-600">{t.monthlyBilling}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map(tier => (
            <div
              key={tier.id}
              className={`relative bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 ${
                tier.popular ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              {tier.badge && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 text-xs font-bold rounded-bl-lg">
                  {tier.badge}
                </div>
              )}

              <div className="p-6 border-b">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold">${tier.price}</span>
                  {tier.price > 0 && <span className="text-gray-600 ml-2">{t.perMonth}</span>}
                </div>
                
                {vendorTier === tier.id ? (
                  <div className="bg-green-100 text-green-800 py-2 px-4 rounded-lg font-medium text-center">
                    {t.currentPlanBadge}
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (tier.price === 0) {
                        setVendorTier(tier.id);
                        showToast(`Switched to ${tier.name} plan`, 'success');
                      } else {
                        showToast(t.comingSoon + ' - Payment integration', 'info');
                      }
                    }}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition ${
                      tier.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {t.selectPlan}
                  </button>
                )}
              </div>

              <div className="p-6">
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      {feature.included ? (
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      )}
                      <span className={feature.included ? 'text-gray-800' : 'text-gray-400'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">{lang === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2">
                {lang === 'en' ? 'Can I change plans anytime?' : '¿Puedo cambiar de plan en cualquier momento?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {lang === 'en' 
                  ? 'Yes! Upgrade or downgrade anytime. Changes take effect immediately.' 
                  : 'Sí! Mejora o reduce tu plan en cualquier momento. Los cambios se aplican inmediatamente.'}
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-2">
                {lang === 'en' ? 'What happens to my listings if I downgrade?' : '¿Qué pasa con mis anuncios si bajo de plan?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {lang === 'en' 
                  ? 'Existing listings stay active, but you cannot create new ones until within your tier limit.' 
                  : 'Los anuncios existentes permanecen activos, pero no podrás crear nuevos hasta estar dentro del límite.'}
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-2">
                {lang === 'en' ? 'How does commission work?' : '¿Cómo funciona la comisión?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {lang === 'en' 
                  ? 'Commission is charged only on completed transactions. Lower tiers = lower fees!' 
                  : '¡La comisión se cobra solo en transacciones completadas. Niveles más altos = tarifas más bajas!'}
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-2">
                {lang === 'en' ? 'What payment methods do you accept?' : '¿Qué métodos de pago aceptan?'}
              </h3>
              <p className="text-gray-600 text-sm">
                {lang === 'en' 
                  ? 'Credit cards, debit cards, and PayPal. Crypto payments coming soon!' 
                  : '¡Tarjetas de crédito, débito y PayPal. Pagos con cripto próximamente!'}
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 mb-8">
          <h2 className="text-2xl font-bold mb-8 text-center">
            {lang === 'en' ? 'What Our Vendors Say' : 'Lo Que Dicen Nuestros Vendedores'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex gap-1 mb-3">
                {'⭐'.repeat(5)}
              </div>
              <p className="text-gray-700 mb-4">
                {lang === 'en' 
                  ? '"The Pro plan analytics helped me double my sales in 3 months!"' 
                  : '"¡Las analíticas del plan Pro me ayudaron a duplicar mis ventas en 3 meses!"'}
              </p>
              <p className="font-bold">Maria G.</p>
              <p className="text-sm text-gray-600">{t.pro} {t.membership}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex gap-1 mb-3">
                {'⭐'.repeat(5)}
              </div>
              <p className="text-gray-700 mb-4">
                {lang === 'en' 
                  ? '"Started free, upgraded to Starter. Best decision for my small business!"' 
                  : '"Empecé gratis, mejoré a Inicial. ¡Mejor decisión para mi pequeño negocio!"'}
              </p>
              <p className="font-bold">Carlos R.</p>
              <p className="text-sm text-gray-600">{t.starter} {t.membership}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex gap-1 mb-3">
                {'⭐'.repeat(5)}
              </div>
              <p className="text-gray-700 mb-4">
                {lang === 'en' 
                  ? '"Elite support team is amazing. They helped optimize my entire catalog!"' 
                  : '"¡El equipo de soporte Elite es increíble. Me ayudaron a optimizar todo mi catálogo!"'}
              </p>
              <p className="font-bold">Ana S.</p>
              <p className="text-sm text-gray-600">{t.elite} {t.membership}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const VendorDashboard = () => {
    const stats = getVendorStats();
    const limits = getTierLimits(vendorTier);
    const topListings = myListings
      .map(l => ({ ...l, views: listingViews[l.id] || 0 }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 3);

    return (
      <div className="max-w-6xl mx-auto mt-8">
        {/* Header */}
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{t.dashboard}</h1>
              <p className="text-gray-600">{currentUser?.email}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">{t.currentPlan}</p>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold capitalize">{t[vendorTier]}</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                  {stats.activeListings}/{limits.listings} {t.maxListings}
                </span>
              </div>
            </div>
          </div>

          {/* Upgrade Banner */}
          {vendorTier === 'free' && stats.activeListings >= 3 && (
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-lg">
              <p className="font-bold mb-1">🚀 {t.upgradePlan}</p>
              <p className="text-sm mb-3">Get more listings, better analytics, and priority support</p>
              <button 
                onClick={() => setView('membership')}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
              >
                {t.upgradeNow}
              </button>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.revenue}</p>
            <p className="text-3xl font-bold text-green-600">${stats.revenue}</p>
            <p className="text-xs text-gray-500 mt-1">{t.thisMonth}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.orders}</p>
            <p className="text-3xl font-bold text-blue-600">{stats.orders}</p>
            <p className="text-xs text-gray-500 mt-1">{t.thisMonth}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.views}</p>
            <p className="text-3xl font-bold text-purple-600">{stats.totalViews}</p>
            <p className="text-xs text-gray-500 mt-1">{t.thisMonth}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.conversion}</p>
            <p className="text-3xl font-bold text-orange-600">{stats.conversion}%</p>
            <p className="text-xs text-gray-500 mt-1">{stats.orders} / {stats.totalViews} {t.views}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t.activeListings}</p>
              <p className="text-2xl font-bold">{stats.activeListings}</p>
            </div>
            <button onClick={() => setView('myListings')} className="text-blue-600 hover:text-blue-800">
              →
            </button>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t.unreadMessages}</p>
              <p className="text-2xl font-bold">{stats.unreadMessages}</p>
            </div>
            <button onClick={() => setView('messages')} className="text-blue-600 hover:text-blue-800">
              →
            </button>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{t.pendingOffers}</p>
              <p className="text-2xl font-bold">{stats.pendingOffers}</p>
            </div>
            <button onClick={() => setView('offers')} className="text-blue-600 hover:text-blue-800">
              →
            </button>
          </div>
        </div>

        {/* Top Performing Listings */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4">{t.topPerforming}</h2>
          {topListings.length === 0 ? (
            <p className="text-gray-500 text-center py-8">{t.noListings}</p>
          ) : (
            <div className="space-y-3">
              {topListings.map((listing, idx) => (
                <div key={listing.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-50">
                  <div className="text-2xl font-bold text-gray-300">#{idx + 1}</div>
                  <div className={`w-16 h-16 ${getCategoryColor(listing.category)} rounded flex items-center justify-center text-2xl`}>
                    {getCategoryIcon(listing.category)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold">{listing.title}</h3>
                    <p className="text-sm text-gray-600">${listing.price} • {t.categories[listing.category]}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-purple-600">{listing.views}</p>
                    <p className="text-xs text-gray-500">{t.views}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const MyMessagesView = () => {
    const conversations = getConversations();

    return (
      <div className="max-w-4xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            {t.myMessages}
            {getUnreadCount() > 0 && (
              <span className="bg-purple-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center">
                {getUnreadCount()}
              </span>
            )}
          </h1>
        </div>

        <div className="bg-white rounded-lg shadow-lg">
          {conversations.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p>{t.noMessages}</p>
            </div>
          ) : (
            <div className="divide-y">
              {conversations.map((conv, idx) => {
                const listing = listings.find(l => l.id === conv.listingId);
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedConversation({ listing, recipientEmail: conv.otherUser });
                      setShowMessageModal(true);
                      // Mark as read
                      setMessages(messages.map(m => 
                        m.toUser === currentUser.email && m.fromUser === conv.otherUser && m.listingId === conv.listingId
                          ? { ...m, read: true }
                          : m
                      ));
                    }}
                    className="p-4 hover:bg-gray-50 cursor-pointer transition"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{listing?.title}</h3>
                        <p className="text-sm text-gray-600">{conv.otherUser}</p>
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 truncate">
                      {conv.lastMessage.fromUser === currentUser.email ? 'You: ' : ''}
                      {conv.lastMessage.text}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {getTimeAgo(conv.lastMessage.createdAt)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const BrowseView = () => (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        {/* Search and Category Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t.search}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t.location}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </div>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">{t.allCategories}</option>
            {Object.keys(t.categories).map(key => (
              <option key={key} value={key}>{t.categories[key]}</option>
            ))}
          </select>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">{t.newest}</option>
            <option value="oldest">{t.oldest}</option>
            <option value="priceLowHigh">{t.priceLowHigh}</option>
            <option value="priceHighLow">{t.priceHighLow}</option>
          </select>
        </div>

        {/* Price Range Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-gray-700">{t.priceRange}:</span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder={t.minPrice}
              className="w-24 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              min="0"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              placeholder={t.maxPrice}
              className="w-24 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
            />
          </div>
          
          {/* Quick Price Filters */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => { setMinPrice(''); setMaxPrice('50'); }}
              className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition"
            >
              &lt; $50
            </button>
            <button
              onClick={() => { setMinPrice('50'); setMaxPrice('200'); }}
              className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition"
            >
              $50 - $200
            </button>
            <button
              onClick={() => { setMinPrice('200'); setMaxPrice(''); }}
              className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition"
            >
              &gt; $200
            </button>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="ml-auto px-4 py-2 text-sm bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition font-medium"
            >
              {t.clearFilters}
            </button>
          )}
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="mt-3 pt-3 border-t flex flex-wrap gap-2">
            {searchTerm && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs flex items-center gap-1">
                Search: "{searchTerm}"
                <button onClick={() => setSearchTerm('')} className="hover:text-blue-900">×</button>
              </span>
            )}
            {locationFilter && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs flex items-center gap-1">
                Location: {locationFilter}
                <button onClick={() => setLocationFilter('')} className="hover:text-blue-900">×</button>
              </span>
            )}
            {categoryFilter !== 'all' && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs flex items-center gap-1">
                {t.categories[categoryFilter]}
                <button onClick={() => setCategoryFilter('all')} className="hover:text-blue-900">×</button>
              </span>
            )}
            {(minPrice || maxPrice) && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs flex items-center gap-1">
                Price: {minPrice || '0'} - {maxPrice || '∞'}
                <button onClick={() => { setMinPrice(''); setMaxPrice(''); }} className="hover:text-blue-900">×</button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-4 flex justify-between items-center">
        <p className="text-sm text-gray-600">
          {t.showingResults} <span className="font-bold">{sortedListings.length}</span> {t.of} <span className="font-bold">{listings.length}</span> {t.results}
        </p>
        {hasActiveFilters && sortedListings.length < listings.length && (
          <p className="text-xs text-blue-600">
            {listings.length - sortedListings.length} {lang === 'en' ? 'hidden by filters' : 'ocultos por filtros'}
          </p>
        )}
      </div>

      {sortedListings.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">{t.noListings}</h3>
          {hasActiveFilters && (
            <>
              <p className="text-gray-600 mb-4">
                {lang === 'en' 
                  ? 'Try adjusting your filters to see more results' 
                  : 'Intenta ajustar tus filtros para ver más resultados'}
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {t.clearFilters}
              </button>
            </>
          )}
          {!hasActiveFilters && (
            <p className="text-gray-600">
              {lang === 'en' 
                ? 'Be the first to post a listing!' 
                : '¡Sé el primero en publicar un anuncio!'}
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedListings.map(listing => (
            <div key={listing.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
              <div className="mb-3">
                <h3 className="text-xl font-bold mb-2">{listing.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{listing.description}</p>
              </div>
              <div className="mb-3">
                <p className="text-2xl font-bold text-blue-600">${listing.price}</p>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {listing.location}
                </span>
                <span className="flex items-center gap-1">
                  <Tag size={14} />
                  {t.categories[listing.category]}
                </span>
              </div>
              <button
                onClick={() => setSelectedListing(listing)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {t.viewDetails}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (selectedListing) {
    return (
      <div className="min-h-screen bg-gray-50">
        <ToastContainer />
        {showOfferModal && (
          <OfferModal listing={selectedListing} onClose={() => setShowOfferModal(false)} />
        )}
        {showMessageModal && selectedConversation && (
          <MessageModal 
            listing={selectedConversation.listing} 
            recipientEmail={selectedConversation.recipientEmail}
            onClose={() => setShowMessageModal(false)}
            currentUserEmail={currentUser.email}
            allMessages={messages}
            onSendMessage={handleSendMessage}
            translations={t}
            language={lang}
          />
        )}
        <nav className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => setSelectedListing(null)}>
              {t.appName}
            </h1>
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              <Globe size={20} />
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </nav>
        <div className="px-4 py-6">
          <ListingDetail listing={selectedListing} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />
      {showOfferModal && selectedListing && (
        <OfferModal listing={selectedListing} onClose={() => setShowOfferModal(false)} />
      )}
      {showMessageModal && selectedConversation && (
        <MessageModal 
          listing={selectedConversation.listing} 
          recipientEmail={selectedConversation.recipientEmail}
          onClose={() => setShowMessageModal(false)}
          currentUserEmail={currentUser.email}
          allMessages={messages}
          onSendMessage={handleSendMessage}
          translations={t}
          language={lang}
        />
      )}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => setView('browse')}>
                {t.appName}
              </h1>
              <p className="hidden md:block text-sm text-gray-600">{t.tagline}</p>
            </div>
            
            <div className="flex items-center gap-3">
              {currentUser ? (
                <>
                  <button
                    onClick={() => {
                      setEditingListing(null);
                      setView('create');
                    }}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Plus size={20} />
                    {t.createListing}
                  </button>
                  <button
                    onClick={() => setView('browse')}
                    className="px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    {t.browse}
                  </button>
                  <button
                    onClick={() => setView('myListings')}
                    className="px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    {t.myListings}
                  </button>
                  <button
                    onClick={() => setView('dashboard')}
                    className="px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    {t.dashboard}
                  </button>
                  <button
                    onClick={() => setView('favorites')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 relative"
                  >
                    <Heart size={18} />
                    {t.myFavorites}
                    {favorites.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {favorites.length}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setView('offers')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 relative"
                  >
                    {t.myOffers}
                    {getMyReceivedOffers().length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {getMyReceivedOffers().length}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setView('messages')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 relative"
                  >
                    {t.myMessages}
                    {getUnreadCount() > 0 && (
                      <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {getUnreadCount()}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <Globe size={18} />
                    <span className="text-sm">{lang === 'en' ? 'ES' : 'EN'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentUser(null);
                      showToast(t.logoutSuccess, 'info');
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <LogOut size={20} />
                    {t.logout}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setView('login')}
                    className="px-3 py-2 text-sm md:text-base rounded-lg hover:bg-gray-100 border border-gray-300"
                  >
                    {t.login}
                  </button>
                  <button
                    onClick={() => setView('register')}
                    className="bg-blue-600 text-white px-3 py-2 text-sm md:text-base rounded-lg hover:bg-blue-700 transition"
                  >
                    {t.register}
                  </button>
                  <button
                    onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                    className="flex items-center gap-1 px-2 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <Globe size={18} />
                    <span className="text-sm">{lang === 'en' ? 'ES' : 'EN'}</span>
                  </button>
                </>
              )}
            </div>


          </div>

          {showMobileMenu && (
            <div className="md:hidden mt-4 py-4 border-t">
              {currentUser ? (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setView('create');
                      setShowMobileMenu(false);
                    }}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Plus size={20} />
                    {t.createListing}
                  </button>
                  <button
                    onClick={() => {
                      setView('browse');
                      setShowMobileMenu(false);
                    }}
                    className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left"
                  >
                    {t.browse}
                  </button>
                  <button
                    onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <Globe size={20} />
                    {lang === 'en' ? 'ES' : 'EN'}
                  </button>
                  <button
                    onClick={() => {
                      setCurrentUser(null);
                      setShowMobileMenu(false);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <LogOut size={20} />
                    {t.logout}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setView('login');
                      setShowMobileMenu(false);
                    }}
                    className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left"
                  >
                    {t.login}
                  </button>
                  <button
                    onClick={() => {
                      setView('register');
                      setShowMobileMenu(false);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    {t.register}
                  </button>
                  <button
                    onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <Globe size={20} />
                    {lang === 'en' ? 'ES' : 'EN'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      <div className="px-4 py-6">
        {!currentUser && view !== 'login' && view !== 'register' && (
          <div className="max-w-6xl mx-auto mb-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-center text-blue-800">
              {t.welcomeMsg}
            </p>
          </div>
        )}

        {view === 'login' && <AuthView mode="login" />}
        {view === 'register' && <AuthView mode="register" />}
        {view === 'create' && currentUser && <CreateListingView />}
        {view === 'myListings' && currentUser && <MyListingsView />}
        {view === 'dashboard' && currentUser && <VendorDashboard />}
        {view === 'membership' && currentUser && <MembershipPage />}
        {view === 'favorites' && currentUser && <MyFavoritesView />}
        {view === 'offers' && currentUser && <MyOffersView />}
        {view === 'messages' && currentUser && <MyMessagesView />}
        {viewingUser && <UserProfileView userEmail={viewingUser} />}
        {!viewingUser && view === 'browse' && <BrowseView />}
      </div>
    </div>
  );
};

export default IgotsMarketplace;