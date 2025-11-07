import React, { useState, useMemo, useCallback } from 'react';
import { Search, Plus, MapPin, Tag, Globe, LogOut, X, Heart, CheckCircle, XCircle, Info } from 'lucide-react';

const IgotsMarketplace = () => {
  // State Management
  const [lang, setLang] = useState('en');
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('browse');
  const [listings, setListings] = useState([
    { id: 1, title: 'iPhone 13 Pro', description: 'Excellent condition, includes charger', price: 650, category: 'electronics', type: 'product', location: 'San José', seller: 'demo@user.com', createdAt: new Date('2024-10-15'), bundledServices: [] },
    { id: 2, title: 'Web Development Services', description: 'Full-stack development for small businesses', price: 50, category: 'services-pro', type: 'service', location: 'Remote', seller: 'dev@example.com', createdAt: new Date('2024-10-20'), bundledServices: [] },
    { id: 3, title: 'Homemade Pizza Delivery', description: 'Fresh artisan pizza delivered to your door', price: 15, category: 'food', type: 'both', location: 'Heredia', seller: 'pizzachef@example.com', createdAt: new Date('2024-10-22'), bundledServices: [] }
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedListing, setSelectedListing] = useState(null);
  const [editingListing, setEditingListing] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [sortBy, setSortBy] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [offers, setOffers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [vendorTier, setVendorTier] = useState('free');
  const [listingViews, setListingViews] = useState({});
  const [vendorBadges, setVendorBadges] = useState({
    'demo@user.com': ['verified', 'insured', 'local'],
    'dev@example.com': ['verified'],
    'pizzachef@example.com': ['verified', 'local']
  });
  const [verificationRequests, setVerificationRequests] = useState([]);
  const [inventory, setInventory] = useState({
    1: { stock: 5, lowStockThreshold: 3, trackInventory: true },
    2: { stock: null, lowStockThreshold: null, trackInventory: false },
    3: { stock: 12, lowStockThreshold: 5, trackInventory: true }
  });
  const [inventoryHistory, setInventoryHistory] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [escrowBalances, setEscrowBalances] = useState({});
  const [blockchainLedger, setBlockchainLedger] = useState([]);
  
  // Modal states
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showServiceRequestModal, setShowServiceRequestModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showEscrowModal, setShowEscrowModal] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [showPartialReleaseModal, setShowPartialReleaseModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedConversation, setSelectedConversation] = useState(null);

  // Translations
  const translations = {
    en: {
      appName: 'igots.it', tagline: 'Get what you need, sell what you have', login: 'Login', register: 'Register', logout: 'Logout', search: 'Search...', location: 'Location', category: 'Category', allCategories: 'All Categories', createListing: 'Create Listing', browse: 'Browse', myListings: 'My Listings', myProfile: 'My Profile', myFavorites: 'My Favorites',
      categories: { electronics: 'Electronics & Tech', home: 'Home & Garden', food: 'Food & Beverage', 'services-pro': 'Professional Services', 'services-personal': 'Personal Services', fashion: 'Fashion & Apparel', other: 'Other' },
      listingType: 'Listing Type', product: 'Product', service: 'Service', both: 'Product + Service', title: 'Title', description: 'Description', price: 'Price', submit: 'Post Listing', cancel: 'Cancel', viewDetails: 'View Details', contactSeller: 'Contact Seller', postedBy: 'Posted by', email: 'Email', password: 'Password', noListings: 'No listings found', welcomeMsg: '👋 Welcome! Please login or register to create listings.', backToBrowse: '← Back to Browse', loginHint: '💡 Demo password: demo123', save: 'Save Changes', dashboard: 'Dashboard', analytics: 'Analytics', inventory: 'Inventory', verification: 'Verification', escrow: 'Escrow', blockchain: 'Blockchain', serviceRequests: 'Service Requests', milestones: 'Milestones', partialRelease: 'Partial Release', makeOffer: 'Make Offer', requestService: 'Request Service', verifiedVendor: 'Verified Vendor', insuredProvider: 'Insured Provider', localStock: 'Local Stock', releasePayment: 'Release Payment', fileDispute: 'File Dispute', createMilestones: 'Create Milestones', proposeMilestones: 'Propose Milestones', releaseMilestone: 'Release Milestone', totalAmount: 'Total Amount', remaining: 'Remaining', bundleBuilder: 'Bundle Builder', addService: 'Add Service', bundlePrice: 'Bundle Price'
    },
    es: {
      appName: 'igots.it', tagline: 'Consigue lo que necesitas, vende lo que tienes', login: 'Iniciar Sesión', register: 'Registrarse', logout: 'Cerrar Sesión', search: 'Buscar...', location: 'Ubicación', category: 'Categoría', allCategories: 'Todas las Categorías', createListing: 'Crear Anuncio', browse: 'Explorar', myListings: 'Mis Anuncios', myProfile: 'Mi Perfil', myFavorites: 'Mis Favoritos',
      categories: { electronics: 'Electrónica y Tecnología', home: 'Hogar y Jardín', food: 'Comida y Bebida', 'services-pro': 'Servicios Profesionales', 'services-personal': 'Servicios Personales', fashion: 'Moda y Vestimenta', other: 'Otro' },
      listingType: 'Tipo de Anuncio', product: 'Producto', service: 'Servicio', both: 'Producto + Servicio', title: 'Título', description: 'Descripción', price: 'Precio', submit: 'Publicar Anuncio', cancel: 'Cancelar', viewDetails: 'Ver Detalles', contactSeller: 'Contactar Vendedor', postedBy: 'Publicado por', email: 'Correo Electrónico', password: 'Contraseña', noListings: 'No se encontraron anuncios', welcomeMsg: '👋 ¡Bienvenido! Por favor inicia sesión o regístrate para crear anuncios.', backToBrowse: '← Volver a Explorar', loginHint: '💡 Contraseña demo: demo123', save: 'Guardar Cambios', dashboard: 'Panel', analytics: 'Analíticas', inventory: 'Inventario', verification: 'Verificación', escrow: 'Depósito en Garantía', blockchain: 'Blockchain', serviceRequests: 'Solicitudes de Servicio', milestones: 'Hitos', partialRelease: 'Liberación Parcial', makeOffer: 'Hacer Oferta', requestService: 'Solicitar Servicio', verifiedVendor: 'Vendedor Verificado', insuredProvider: 'Proveedor Asegurado', localStock: 'Stock Local', releasePayment: 'Liberar Pago', fileDispute: 'Presentar Disputa', createMilestones: 'Crear Hitos', proposeMilestones: 'Proponer Hitos', releaseMilestone: 'Liberar Hito', totalAmount: 'Cantidad Total', remaining: 'Restante', bundleBuilder: 'Constructor de Paquetes', addService: 'Agregar Servicio', bundlePrice: 'Precio del Paquete'
    }
  };

  const t = useMemo(() => translations[lang], [lang]);

  // Helper Functions
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(toast => toast.id !== id)), 3000);
  };

  const generateTransactionHash = () => '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  const generateWalletAddress = () => '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

  // Authentication
  const handleLogin = () => {
    const email = document.getElementById('login-email')?.value;
    const password = document.getElementById('login-password')?.value;
    if (email && password === 'demo123') {
      setCurrentUser({ email });
      setView('browse');
      showToast(lang === 'en' ? 'Welcome back!' : '¡Bienvenido de nuevo!', 'success');
    } else {
      alert(lang === 'en' ? 'Invalid password. Use "demo123"' : 'Contraseña incorrecta. Usa "demo123"');
    }
  };

  // Escrow & Blockchain Functions
  const createEscrowTransaction = (offerId, listing, amount) => {
    const txHash = generateTransactionHash();
    const blockNumber = 15000000 + Math.floor(Math.random() * 100000);
    const transaction = {
      id: Date.now(), offerId, listingId: listing.id, listingTitle: listing.title,
      buyerAddress: generateWalletAddress(), sellerAddress: generateWalletAddress(),
      amount, txHash, blockNumber, timestamp: new Date(), status: 'held',
      confirmations: 12, buyer: currentUser.email, seller: listing.seller,
      releasedAmount: 0, remainingAmount: amount, milestones: [], partialReleases: []
    };
    setTransactions(prev => [transaction, ...prev]);
    setBlockchainLedger(prev => [{
      blockNumber, txHash, timestamp: new Date(), from: transaction.buyerAddress,
      to: transaction.sellerAddress, value: amount, type: 'escrow_created',
      contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb', verified: true
    }, ...prev]);
    return transaction;
  };

  const releasePartialPayment = (transactionId, releaseAmount, milestone = null) => {
    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction || releaseAmount > transaction.remainingAmount) return;
    const newReleasedAmount = transaction.releasedAmount + releaseAmount;
    const newRemainingAmount = transaction.remainingAmount - releaseAmount;
    const partialRelease = { id: Date.now(), amount: releaseAmount, timestamp: new Date(), milestone, txHash: generateTransactionHash() };
    setTransactions(prev => prev.map(t => t.id === transactionId ? { ...t, releasedAmount: newReleasedAmount, remainingAmount: newRemainingAmount, status: newRemainingAmount === 0 ? 'released' : 'held', partialReleases: [...(t.partialReleases || []), partialRelease] } : t));
    setBlockchainLedger(prev => [{
      blockNumber: transaction.blockNumber + 1, txHash: partialRelease.txHash, timestamp: new Date(),
      from: transaction.buyerAddress, to: transaction.sellerAddress, value: releaseAmount,
      type: 'escrow_partial_release', contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb', verified: true
    }, ...prev]);
    showToast(milestone ? (lang === 'en' ? 'Milestone released!' : '¡Hito liberado!') : (lang === 'en' ? 'Partial payment released!' : '¡Pago parcial liberado!'), 'success');
  };

  // Simple Components
  const ToastContainer = () => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <div key={toast.id} className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg min-w-64 ${toast.type === 'success' ? 'bg-green-500 text-white' : toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}`}>
          {toast.type === 'success' && <CheckCircle size={20} />}
          {toast.type === 'error' && <XCircle size={20} />}
          {toast.type === 'info' && <Info size={20} />}
          <span className="font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  );

  const AuthView = ({ mode }) => (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">{mode === 'login' ? t.login : t.register}</h2>
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800 text-center">{t.loginHint}</div>
      <div className="space-y-4">
        <input id="login-email" type="email" className="w-full px-4 py-2 border rounded-lg" placeholder={t.email} />
        <input id="login-password" type="password" className="w-full px-4 py-2 border rounded-lg" placeholder={t.password} />
        <button onClick={handleLogin} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{mode === 'login' ? t.login : t.register}</button>
      </div>
    </div>
  );

  const BrowseView = () => {
    const filteredListings = listings.filter(listing => {
      const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = !locationFilter || listing.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || listing.category === categoryFilter;
      return matchesSearch && matchesLocation && matchesCategory;
    });

    return (
      <div className="max-w-6xl mx-auto mt-8">
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" placeholder={t.search} className="px-4 py-2 border rounded-lg" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            <input type="text" placeholder={t.location} className="px-4 py-2 border rounded-lg" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} />
            <select className="px-4 py-2 border rounded-lg" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="all">{t.allCategories}</option>
              {Object.keys(t.categories).map(key => <option key={key} value={key}>{t.categories[key]}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map(listing => (
            <div key={listing.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
              <h3 className="text-xl font-bold mb-2">{listing.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{listing.description}</p>
              <p className="text-2xl font-bold text-blue-600 mb-3">${listing.price}</p>
              <button onClick={() => setSelectedListing(listing)} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{t.viewDetails}</button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => setView('browse')}>{t.appName}</h1>
          <div className="flex items-center gap-3">
            {currentUser ? (
              <>
                <button onClick={() => setView('browse')} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t.browse}</button>
                <button onClick={() => setView('dashboard')} className="px-4 py-2 rounded-lg hover:bg-gray-100">{t.dashboard}</button>
                <button onClick={() => setView('escrow')} className="px-4 py-2 rounded-lg hover:bg-gray-100">🔐 {t.escrow}</button>
                <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"><Globe size={18} />{lang === 'en' ? 'ES' : 'EN'}</button>
                <button onClick={() => { setCurrentUser(null); setView('browse'); }} className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"><LogOut size={20} />{t.logout}</button>
              </>
            ) : (
              <>
                <button onClick={() => setView('login')} className="px-4 py-2 rounded-lg hover:bg-gray-100 border">{t.login}</button>
                <button onClick={() => setView('register')} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">{t.register}</button>
                <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"><Globe size={18} />{lang === 'en' ? 'ES' : 'EN'}</button>
              </>
            )}
          </div>
        </div>
      </nav>
      <div className="px-4 py-6">
        {!currentUser && view !== 'login' && view !== 'register' && (
          <div className="max-w-6xl mx-auto mb-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-center text-blue-800">{t.welcomeMsg}</p>
          </div>
        )}
        {view === 'login' && <AuthView mode="login" />}
        {view === 'register' && <AuthView mode="register" />}
        {view === 'browse' && <BrowseView />}
        {view === 'dashboard' && currentUser && (
          <div className="max-w-6xl mx-auto mt-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h1 className="text-3xl font-bold mb-4">{t.dashboard}</h1>
              <p className="text-gray-600">Welcome to your vendor dashboard, {currentUser.email}!</p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg"><p className="text-sm text-blue-600 font-medium">Active Listings</p><p className="text-3xl font-bold text-blue-700">3</p></div>
                <div className="bg-green-50 p-4 rounded-lg"><p className="text-sm text-green-600 font-medium">Total Revenue</p><p className="text-3xl font-bold text-green-700">$1,250</p></div>
                <div className="bg-purple-50 p-4 rounded-lg"><p className="text-sm text-purple-600 font-medium">Escrow Transactions</p><p className="text-3xl font-bold text-purple-700">{transactions.length}</p></div>
              </div>
            </div>
          </div>
        )}
        {view === 'escrow' && currentUser && (
          <div className="max-w-6xl mx-auto mt-8">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-lg shadow-lg mb-6">
              <h1 className="text-3xl font-bold mb-2">🔐 {t.escrow} & {t.blockchain}</h1>
              <p className="text-purple-100">{lang === 'en' ? 'Secure transactions with smart contract escrow and blockchain transparency' : 'Transacciones seguras con depósito en garantía por contrato inteligente y transparencia blockchain'}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">{lang === 'en' ? 'Your Transactions' : 'Tus Transacciones'}</h2>
              {transactions.length === 0 ? (
                <div className="text-center py-12"><p className="text-gray-500">{lang === 'en' ? 'No transactions yet' : 'No hay transacciones aún'}</p></div>
              ) : (
                <div className="space-y-4">
                  {transactions.map(tx => (
                    <div key={tx.id} className="border-2 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div><h3 className="text-xl font-bold">{tx.listingTitle}</h3><p className="text-sm text-gray-600">{tx.buyer === currentUser?.email ? `To: ${tx.seller}` : `From: ${tx.buyer}`}</p></div>
                        <div className="text-right"><p className="text-3xl font-bold text-green-600">${tx.amount}</p><span className={`text-xs px-3 py-1 rounded-full ${tx.status === 'held' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{tx.status}</span></div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div><p className="text-gray-600">Total Released:</p><p className="font-bold text-green-600">${tx.releasedAmount.toFixed(2)}</p></div>
                          <div><p className="text-gray-600">Remaining:</p><p className="font-bold text-purple-600">${tx.remainingAmount.toFixed(2)}</p></div>
                        </div>
                      </div>
                      {tx.buyer === currentUser?.email && tx.status === 'held' && (
                        <div className="flex gap-3">
                          <button onClick={() => releasePartialPayment(tx.id, tx.remainingAmount)} className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">✓ {t.releasePayment}</button>
                          <button onClick={() => { setSelectedTransaction(tx); setShowPartialReleaseModal(true); }} className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">💵 {t.partialRelease}</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {showPartialReleaseModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{t.partialRelease}</h2>
              <button onClick={() => setShowPartialReleaseModal(false)} className="text-gray-500"><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between mb-2"><span className="text-sm">Total:</span><span className="font-bold">${selectedTransaction.amount}</span></div>
                <div className="flex justify-between mb-2"><span className="text-sm">Released:</span><span className="font-bold text-green-600">${selectedTransaction.releasedAmount.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-sm">Remaining:</span><span className="font-bold text-purple-600">${selectedTransaction.remainingAmount.toFixed(2)}</span></div>
              </div>
              <input id="release-amount" type="number" step="0.01" max={selectedTransaction.remainingAmount} className="w-full px-4 py-2 border rounded-lg" placeholder={t.releaseAmount} />
              <div className="grid grid-cols-4 gap-2">
                {[25, 50, 75, 100].map(pct => (
                  <button key={pct} onClick={() => { const input = document.getElementById('release-amount'); if (input) input.value = (selectedTransaction.remainingAmount * pct / 100).toFixed(2); }} className="py-2 border rounded-lg hover:bg-purple-50 text-sm">{pct}%</button>
                ))}
              </div>
              <button onClick={() => { const amount = parseFloat(document.getElementById('release-amount')?.value || '0'); if (amount > 0 && amount <= selectedTransaction.remainingAmount) { releasePartialPayment(selectedTransaction.id, amount); setShowPartialReleaseModal(false); } }} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">{t.releasePartial}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IgotsMarketplace;
