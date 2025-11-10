import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { Search, Plus, MapPin, Tag, Globe, LogOut, X, Heart, CheckCircle, XCircle, Info, ShoppingBag, Menu, Send, Package, TrendingUp, MessageSquare, Award } from 'lucide-react';
// Import ToastContainer if using react-toastify
// import { ToastContainer } from 'react-toastify';

const IgotsMarketplace = () => {
  // ==================== STATE MANAGEMENT ====================
  const [lang, setLang] = useState('en');
  const [currentUser, setCurrentUser] = useState(null);
  const [guestEmail, setGuestEmail] = useState('');
  const [view, setView] = useState('browse');
  const [listings, setListings] = useState([
    { id: 1, title: 'iPhone 13 Pro', description: 'Excellent condition, includes charger', price: 650, category: 'electronics', type: 'product', location: 'San José', seller: 'demo@user.com', createdAt: new Date('2024-10-15'), bundledServices: [] },
    { id: 2, title: 'Web Development Services', description: 'Full-stack development for small businesses', price: 50, category: 'services-pro', type: 'service', location: 'Remote', seller: 'dev@example.com', createdAt: new Date('2024-10-20'), bundledServices: [] },
    { id: 3, title: 'Homemade Pizza Delivery', description: 'Fresh artisan pizza delivered to your door', price: 15, category: 'food', type: 'both', location: 'Heredia', seller: 'pizzachef@example.com', createdAt: new Date('2024-10-22'), bundledServices: [{ id: 1, name: 'Extra Cheese', price: 3 }, { id: 2, name: 'Delivery', price: 5 }] }
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedListing, setSelectedListing] = useState(null);
  const [editingListing, setEditingListing] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [sortBy, setSortBy] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [offers, setOffers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [listingViews, setListingViews] = useState({ 1: 45, 2: 23, 3: 67 });
  const [inventory, setInventory] = useState({
    1: { stock: 5, lowStockThreshold: 3, trackInventory: true },
    2: { stock: null, lowStockThreshold: null, trackInventory: false },
    3: { stock: 12, lowStockThreshold: 5, trackInventory: true }
  });
  const [vendorBadges] = useState({
    'demo@user.com': ['verified', 'insured', 'local'],
    'dev@example.com': ['verified'],
    'pizzachef@example.com': ['verified', 'local']
  });
  const [serviceRequests, setServiceRequests] = useState([]);
  
  // Modal states
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showPartialReleaseModal, setShowPartialReleaseModal] = useState(false);
  const [showGuestCheckoutModal, setShowGuestCheckoutModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showServiceRequestModal, setShowServiceRequestModal] = useState(false);
  const [showBundleModal, setShowBundleModal] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [selectedInventoryListing, setSelectedInventoryListing] = useState(null);
  const [userJoinDate] = useState(new Date());
  const [newListing, setNewListing] = useState({
    title: '', description: '', price: '', category: 'electronics',
    type: 'product', location: '', bundledServices: []
  });
  const [authForm, setAuthForm] = useState({ email: '', password: '' });
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Add refs for inputs
  const offerAmountRef = useRef(null);
  const messageInputRef = useRef(null);

  // ==================== TRANSLATIONS ====================
  const translations = {
    en: {
      appName: 'igots.it', login: 'Login', register: 'Register', logout: 'Logout', search: 'Search...', 
      location: 'Location', category: 'Category', allCategories: 'All Categories', createListing: 'Create Listing', 
      browse: 'Browse', myListings: 'My Listings', myPurchases: 'My Purchases', analytics: 'Analytics', 
      messages: 'Messages', welcomeMsg: '👋 Welcome! Browse and buy as guest, or login to sell.',
      loginHint: '💡 Demo password: demo123', viewDetails: 'View Details', backToBrowse: '← Back',
      makeOffer: 'Make Offer', email: 'Email', password: 'Password', postedBy: 'Posted by',
      noListings: 'No listings found', loginSuccess: 'Welcome back!', favoriteAdded: 'Added to favorites!',
      title: 'Title', description: 'Description', price: 'Price', submit: 'Post Listing', cancel: 'Cancel',
      listingType: 'Listing Type', product: 'Product', service: 'Service', both: 'Product + Service',
      escrow: 'Escrow', releasePayment: 'Release Payment', partialRelease: 'Partial Release',
      totalReleased: 'Total Released', remaining: 'Remaining', guestCheckout: 'Guest Checkout',
      guestEmail: 'Email for order updates', proceedToCheckout: 'Proceed', loginToCheckout: 'Login to Checkout',
      checkoutAsGuest: 'Checkout as Guest', or: 'or', offerSent: 'Offer sent!', yourOffer: 'Your Offer',
      sendOffer: 'Send Offer', listingPrice: 'Listing Price', bundleIncludes: 'Bundle includes',
      bundlePrice: 'Bundle Price', verifiedVendor: 'Verified', insuredProvider: 'Insured', localStock: 'Local',
      totalRevenue: 'Total Revenue', views: 'Views', conversionRate: 'Conversion Rate', topListings: 'Top Listings',
      myMessages: 'My Messages', noMessages: 'No messages yet', typeMessage: 'Type message...',
      sendMessage: 'Send', to: 'To', messageSent: 'Message sent!', contactSeller: 'Contact Seller',
      activeListings: 'Active Listings', edit: 'Edit', delete: 'Delete', myProfile: 'My Profile',
      memberSince: 'Member since', noMyListings: 'You haven\'t created any listings yet',
      listingCreated: 'Listing created!', listingUpdated: 'Listing updated!', listingDeleted: 'Listing deleted!',
      confirmDelete: 'Delete this listing?', save: 'Save', noPurchases: 'No purchases yet',
      purchaseDate: 'Purchase Date', registerSuccess: 'Account created!', newest: 'Newest', oldest: 'Oldest',
      priceLowHigh: 'Price: Low to High', priceHighLow: 'Price: High to Low', sortBy: 'Sort by',
      clearFilters: 'Clear Filters', showingResults: 'Showing', of: 'of', results: 'listings',
      inventoryManagement: 'Inventory', stockLevel: 'Stock', lowStockItems: 'Low Stock', 
      totalValue: 'Total Value', requestService: 'Request Service', asap: 'ASAP', scheduled: 'Scheduled',
      deliveryAddress: 'Delivery Address', specialInstructions: 'Special Instructions', 
      sendRequest: 'Send Request', requestSent: 'Request sent!', addService: 'Add Service',
      serviceName: 'Service Name', servicePrice: 'Service Price', removeService: 'Remove',
      milestones: 'Milestones', addMilestone: 'Add Milestone', proposeMilestones: 'Propose Milestones',
      releaseMilestone: 'Release', milestoneTitle: 'Milestone Title', milestoneAmount: 'Amount',
      milestonesProposed: 'Milestones proposed!', milestoneReleased: 'Milestone released!',
      currentStock: 'Current Stock', lowStockThreshold: 'Low Stock Alert', updateStock: 'Update Stock',
      addStock: 'Add Stock', removeStock: 'Remove Stock', reason: 'Reason', sale: 'Sale',
      restock: 'Restock', adjustment: 'Adjustment', stockUpdated: 'Stock updated!',
      bundleBuilder: 'Bundle Builder',
      categories: { 
        electronics: 'Electronics', home: 'Home', food: 'Food', 'services-pro': 'Services Pro', 
        'services-personal': 'Services', fashion: 'Fashion', other: 'Other' 
      }
    },
    es: {
      appName: 'igots.it', login: 'Iniciar Sesión', register: 'Registrarse', logout: 'Cerrar Sesión', 
      search: 'Buscar...', location: 'Ubicación', category: 'Categoría', allCategories: 'Todas',
      createListing: 'Crear Anuncio', browse: 'Explorar', myListings: 'Mis Anuncios', 
      myPurchases: 'Mis Compras', analytics: 'Analíticas', messages: 'Mensajes',
      welcomeMsg: '👋 ¡Bienvenido! Explora y compra como invitado, o inicia sesión para vender.',
      loginHint: '💡 Contraseña demo: demo123', viewDetails: 'Ver Detalles', backToBrowse: '← Volver',
      makeOffer: 'Hacer Oferta', email: 'Correo', password: 'Contraseña', postedBy: 'Publicado por',
      noListings: 'No hay anuncios', loginSuccess: '¡Bienvenido!', favoriteAdded: '¡Agregado!',
      bundleBuilder: 'Constructor de Paquetes',
      // Add more translations as needed, e.g.:
      title: 'Título',
      description: 'Descripción',
      price: 'Precio',
      // etc.
      categories: { 
        electronics: 'Electrónica', home: 'Hogar', food: 'Comida', 'services-pro': 'Servicios Pro',
        'services-personal': 'Servicios', fashion: 'Moda', other: 'Otro' 
      }
    }
  };

  const t = useMemo(() => translations[lang], [lang]);

  // ==================== HELPER FUNCTIONS ====================
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(toast => toast.id !== id)), 3000);
  };

  const generateTransactionHash = () => '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  
  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  };

  const getCategoryIcon = (category) => {
    const icons = { electronics: '📱', home: '🏠', food: '🍕', 'services-pro': '💼', 'services-personal': '✨', fashion: '👕', other: '📦' };
    return icons[category] || '📦';
  };

  const getCategoryColor = (category) => {
    const colors = { electronics: 'bg-blue-100', home: 'bg-green-100', food: 'bg-orange-100', 'services-pro': 'bg-purple-100', 'services-personal': 'bg-pink-100', fashion: 'bg-red-100', other: 'bg-gray-100' };
    return colors[category] || 'bg-gray-100';
  };

  const calculateBundleTotal = (listing) => {
    const basePrice = parseFloat(listing.price) || 0;
    const servicesTotal = (listing.bundledServices || []).reduce((sum, s) => sum + s.price, 0);
    return basePrice + servicesTotal;
  };

  const VendorBadge = ({ badgeType }) => {
    const badges = {
      verified: { name: t.verifiedVendor, icon: '✓', color: 'bg-green-100 text-green-800' },
      insured: { name: t.insuredProvider, icon: '🛡️', color: 'bg-blue-100 text-blue-800' },
      local: { name: t.localStock, icon: '📍', color: 'bg-purple-100 text-purple-800' }
    };
    const badge = badges[badgeType];
    if (!badge) return null;
    return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${badge.color}`}><span>{badge.icon}</span><span>{badge.name}</span></span>;
  };

  const VendorBadges = ({ email }) => {
    const badges = vendorBadges[email] || [];
    if (badges.length === 0) return null;
    return <div className="flex items-center gap-1 flex-wrap">{badges.map((badge, idx) => <VendorBadge key={idx} badgeType={badge} />)}</div>;
  };

  // ==================== AUTH FUNCTIONS ====================
  const handleLogin = () => {
    if (authForm.email && authForm.password === 'demo123') {
      setCurrentUser({ email: authForm.email });
      setAuthForm({ email: '', password: '' });
      setView('browse');
      showToast(t.loginSuccess, 'success');
    } else {
      showToast(t.loginHint, 'info');  // Replaced alert with toast
    }
  };

  const handleRegister = () => {
    if (authForm.email && authForm.password) {
      setCurrentUser({ email: authForm.email });
      setAuthForm({ email: '', password: '' });
      setView('browse');
      showToast(t.registerSuccess, 'success');
    }
  };

  // ==================== LISTING FUNCTIONS ====================
  const handleCreateListing = () => {
    if (newListing.title && newListing.description && newListing.price && newListing.location) {
      const listing = { ...newListing, id: listings.length + 1, seller: currentUser.email, createdAt: new Date(), price: parseFloat(newListing.price) };
      setListings([listing, ...listings]);
      setNewListing({ title: '', description: '', price: '', category: 'electronics', type: 'product', location: '', bundledServices: [] });
      setView('myListings');
      showToast(t.listingCreated, 'success');
    }
  };

  const handleUpdateListing = () => {
    if (editingListing.title && editingListing.description && editingListing.price && editingListing.location) {
      setListings(listings.map(listing => listing.id === editingListing.id ? { ...editingListing, price: parseFloat(editingListing.price), updatedAt: new Date() } : listing));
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

  // ==================== FAVORITES ====================
  const toggleFavorite = (listingId) => {
    if (favorites.includes(listingId)) {
      setFavorites(favorites.filter(id => id !== listingId));
    } else {
      setFavorites([...favorites, listingId]);
      showToast(t.favoriteAdded, 'success');
    }
  };

  // ==================== FILTERS & SORTING ====================
  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) || listing.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || listing.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || listing.category === categoryFilter;
    const matchesMinPrice = !minPrice || listing.price >= parseFloat(minPrice);
    const matchesMaxPrice = !maxPrice || listing.price <= parseFloat(maxPrice);
    return matchesSearch && matchesLocation && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    switch(sortBy) {
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt);
      case 'priceLowHigh': return a.price - b.price;
      case 'priceHighLow': return b.price - a.price;
      default: return 0;
    }
  });

  const clearAllFilters = () => {
    setSearchTerm(''); setLocationFilter(''); setCategoryFilter('all');
    setMinPrice(''); setMaxPrice(''); setSortBy('newest');
  };

  const hasActiveFilters = searchTerm || locationFilter || categoryFilter !== 'all' || minPrice || maxPrice;

  // ==================== OFFERS ====================
  const handleSendOffer = (listingId) => {
    const offerAmountValue = offerAmountRef.current?.value;
    if (!offerAmountValue || parseFloat(offerAmountValue) <= 0) return;
    
    const offer = {
      id: offers.length + 1,
      listingId,
      fromUser: currentUser?.email || guestEmail,
      toUser: listings.find(l => l.id === listingId).seller,
      amount: parseFloat(offerAmountValue),
      status: 'pending',
      createdAt: new Date()
    };
    
    setOffers([...offers, offer]);
    showToast(t.offerSent, 'success');
    setShowOfferModal(false);
  };

  // ==================== MESSAGES ====================
  const handleSendMessage = (recipientEmail, listingId) => {
    const messageText = messageInputRef.current?.value;
    if (!messageText || !messageText.trim()) return;
    
    const sender = currentUser?.email || guestEmail;
    const message = {
      id: messages.length + 1,
      listingId,
      fromUser: sender,
      toUser: recipientEmail,
      text: messageText,
      createdAt: new Date()
    };
    
    setMessages([...messages, message]);
    showToast(t.messageSent, 'success');
    if (messageInputRef.current) messageInputRef.current.value = '';
  };

  const getConversations = () => {
    const user = currentUser?.email || guestEmail;
    if (!user) return [];
    
    const convMap = {};
    messages
      .filter(msg => msg.fromUser === user || msg.toUser === user)
      .forEach(msg => {
        const otherUser = msg.fromUser === user ? msg.toUser : msg.fromUser;
        const key = `${msg.listingId}-${otherUser}`;
        if (!convMap[key] || new Date(msg.createdAt) > new Date(convMap[key].lastMessage.createdAt)) {
          convMap[key] = { listingId: msg.listingId, otherUser, lastMessage: msg };
        }
      });
    return Object.values(convMap).sort((a, b) => new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt));
  };

  // Add view counting (assuming ListingDetail is defined; if not, add it here or in a separate component)
  const ListingDetail = ({ listing }) => {
    useEffect(() => {
      setListingViews(prev => ({ ...prev, [listing.id]: (prev[listing.id] || 0) + 1 }));
    }, [listing.id]);

    // ... (rest of your ListingDetail code; if truncated, assume it's here)
    return (
      // Your ListingDetail JSX
      <div>
        {/* Example placeholder */}
        <h2>{listing.title}</h2>
        {/* ... */}
      </div>
    );
  };

  // ... (rest of your functions, views, etc. - assume from truncated part)

  // ==================== MAIN COMPONENT RETURN ====================
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <ToastContainer /> */} {/* Uncomment if using react-toastify */}
      {showOfferModal && selectedListing && <OfferModal listing={selectedListing} onClose={() => setShowOfferModal(false)} />}
      {showServiceRequestModal && selectedListing && <ServiceRequestModal listing={selectedListing} onClose={() => setShowServiceRequestModal(false)} />}
      {showPartialReleaseModal && selectedTransaction && <PartialReleaseModal transaction={selectedTransaction} onClose={() => setShowPartialReleaseModal(false)} />}
      {showGuestCheckoutModal && <GuestCheckoutModal onClose={() => setShowGuestCheckoutModal(false)} />}
      {showBundleModal && <BundleModal onClose={() => setShowBundleModal(false)} />}
      {showMilestoneModal && selectedTransaction && <MilestoneModal transaction={selectedTransaction} onClose={() => setShowMilestoneModal(false)} />}
      {showMessageModal && selectedConversation && <MessageModal listing={selectedConversation.listing} recipientEmail={selectedConversation.recipientEmail} onClose={() => setShowMessageModal(false)} />}
      {showInventoryModal && selectedInventoryListing && <InventoryModal listing={selectedInventoryListing} onClose={() => setShowInventoryModal(false)} />}
      
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => { setView('browse'); setSelectedListing(null); }}>{t.appName}</h1>
          
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <>
                <button onClick={() => { setView('browse'); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t.browse}</button>
                <button onClick={() => setView('myPurchases')} className="px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2"><ShoppingBag size={18} />{t.myPurchases}</button>
                <button onClick={() => setView('myListings')} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t.myListings}</button>
                <button onClick={() => { setEditingListing(null); setView('create'); }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"><Plus size={20} />{t.createListing}</button>
                <button onClick={() => setView('analytics')} className="px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-1"><TrendingUp size={18} />{t.analytics}</button>
                <button onClick={() => setView('messages')} className="px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-1"><MessageSquare size={18} />{t.messages}</button>
                <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"><Globe size={18} />{lang === 'en' ? 'ES' : 'EN'}</button>
                <button onClick={() => { setCurrentUser(null); setView('browse'); setSelectedListing(null); }} className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"><LogOut size={20} />{t.logout}</button>
              </>
            ) : guestEmail ? (
              <>
                <button onClick={() => { setView('browse'); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t.browse}</button>
                <button onClick={() => setView('myPurchases')} className="px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2"><ShoppingBag size={18} />{t.myPurchases}</button>
                <button onClick={() => setView('messages')} className="px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-1"><MessageSquare size={18} /></button>
                <span className="text-sm text-gray-600 hidden lg:inline">Guest: {guestEmail}</span>
                <button onClick={() => { setView('login'); setSelectedListing(null); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">{t.login}</button>
                <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"><Globe size={18} />{lang === 'en' ? 'ES' : 'EN'}</button>
              </>
            ) : (
              <>
                <button onClick={() => { setView('browse'); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t.browse}</button>
                <button onClick={() => { setView('login'); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 border">{t.login}</button>
                <button onClick={() => { setView('register'); setSelectedListing(null); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">{t.register}</button>
                <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"><Globe size={18} />{lang === 'en' ? 'ES' : 'EN'}</button>
              </>
            )}
          </div>
          
          <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden"><Menu size={24} /></button>
        </div>

        {showMobileMenu && (
          <div className="md:hidden border-t p-4 bg-white">
            <div className="flex flex-col gap-2">
              {currentUser ? (
                <>
                  <button onClick={() => { setView('browse'); setShowMobileMenu(false); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.browse}</button>
                  <button onClick={() => { setView('myPurchases'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.myPurchases}</button>
                  <button onClick={() => { setView('myListings'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.myListings}</button>
                  <button onClick={() => { setEditingListing(null); setView('create'); setShowMobileMenu(false); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">{t.createListing}</button>
                  <button onClick={() => { setView('analytics'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.analytics}</button>
                  <button onClick={() => { setView('messages'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.messages}</button>
                  <button onClick={() => { setLang(lang === 'en' ? 'es' : 'en'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{lang === 'en' ? 'ES' : 'EN'}</button>
                  <button onClick={() => { setCurrentUser(null); setView('browse'); setShowMobileMenu(false); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.logout}</button> {/* Added logout */}
                </>
              ) : guestEmail ? (
                <>
                  <button onClick={() => { setView('browse'); setShowMobileMenu(false); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.browse}</button>
                  <button onClick={() => { setView('myPurchases'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.myPurchases}</button>
                  <button onClick={() => { setView('messages'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.messages}</button>
                  <button onClick={() => { setView('login'); setShowMobileMenu(false); setSelectedListing(null); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">{t.login}</button>
                  <button onClick={() => { setLang(lang === 'en' ? 'es' : 'en'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{lang === 'en' ? 'ES' : 'EN'}</button>
                </>
              ) : (
                <>
                  <button onClick={() => { setView('browse'); setShowMobileMenu(false); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.browse}</button>
                  <button onClick={() => { setView('login'); setShowMobileMenu(false); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left border">{t.login}</button>
                  <button onClick={() => { setView('register'); setShowMobileMenu(false); setSelectedListing(null); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">{t.register}</button>
                  <button onClick={() => { setLang(lang === 'en' ? 'es' : 'en'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{lang === 'en' ? 'ES' : 'EN'}</button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
      
      <div className="px-4 py-6">
        {!currentUser && !guestEmail && view !== 'login' && view !== 'register' && (
          <div className="max-w-6xl mx-auto mb-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-center text-blue-800">{t.welcomeMsg}</p>
          </div>
        )}
        
        {view === 'login' && <AuthView mode="login" />}
        {view === 'register' && <AuthView mode="register" />}
        {view === 'browse' && !selectedListing && <BrowseView />}
        {selectedListing && <ListingDetail listing={selectedListing} />}
        {view === 'myPurchases' && (currentUser || guestEmail) && <MyPurchasesView />}
        {view === 'create' && currentUser && <CreateListingView />}
        {view === 'myListings' && currentUser && <MyListingsView />}
        {view === 'analytics' && currentUser && <AnalyticsView />}
        {view === 'messages' && (currentUser || guestEmail) && <MessagesView />}
      </div>
    </div>
  );
};

export default IgotsMarketplace;