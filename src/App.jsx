import React, { useState } from 'react';
import { Search, Plus, MapPin, Tag, Globe, LogOut, Menu, X } from 'lucide-react';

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
      backToBrowse: '← Back to Browse'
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
      backToBrowse: '← Volver a Explorar'
    }
  };

  const t = translations[lang];

  const [newListing, setNewListing] = useState({
    title: '',
    description: '',
    price: '',
    category: 'electronics',
    type: 'product',
    location: ''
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
    return matchesSearch && matchesLocation && matchesCategory;
  });

  const handleLogin = () => {
    if (authForm.email && authForm.password) {
      setCurrentUser({ email: authForm.email });
      setAuthForm({ email: '', password: '' });
      setView('browse');
    }
  };

  const handleRegister = () => {
    if (authForm.email && authForm.password) {
      setCurrentUser({ email: authForm.email });
      setAuthForm({ email: '', password: '' });
      setView('browse');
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
        location: ''
      });
      setView('browse');
    }
  };

  const AuthView = ({ mode }) => (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {mode === 'login' ? t.login : t.register}
      </h2>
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
      <h2 className="text-2xl font-bold mb-6">{t.createListing}</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">{t.listingType}</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={newListing.type}
            onChange={(e) => setNewListing({...newListing, type: e.target.value})}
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
            value={newListing.category}
            onChange={(e) => setNewListing({...newListing, category: e.target.value})}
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
            value={newListing.title}
            onChange={(e) => setNewListing({...newListing, title: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.description}</label>
          <textarea
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            rows="4"
            value={newListing.description}
            onChange={(e) => setNewListing({...newListing, description: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.price} ($)</label>
          <input
            type="number"
            step="0.01"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={newListing.price}
            onChange={(e) => setNewListing({...newListing, price: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t.location}</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={newListing.location}
            onChange={(e) => setNewListing({...newListing, location: e.target.value})}
            placeholder="San José, Heredia, etc."
          />
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleCreateListing}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {t.submit}
          </button>
          <button
            onClick={() => setView('browse')}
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
      <div className="border-b pb-4 mb-4">
        <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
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
      </div>
      <div className="mb-6">
        <p className="text-2xl font-bold text-blue-600 mb-4">${listing.price}</p>
        <p className="text-gray-700 leading-relaxed">{listing.description}</p>
      </div>
      <div className="border-t pt-4">
        <p className="text-sm text-gray-600 mb-2">{t.postedBy}: {listing.seller}</p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          {t.contactSeller}
        </button>
      </div>
    </div>
  );

  const BrowseView = () => (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
        </div>
      </div>

      {filteredListings.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          {t.noListings}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map(listing => (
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
                    onClick={() => setView('create')}
                    className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Plus size={20} />
                    {t.createListing}
                  </button>
                  <button
                    onClick={() => setView('browse')}
                    className="hidden md:block px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    {t.browse}
                  </button>
                  <button
                    onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
                  >
                    <Globe size={18} />
                    <span className="text-sm">{lang === 'en' ? 'ES' : 'EN'}</span>
                  </button>
                  <button
                    onClick={() => setCurrentUser(null)}
                    className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100"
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

            <button
              className="md:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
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
        {view === 'browse' && <BrowseView />}
      </div>
    </div>
  );
};

export default IgotsMarketplace;