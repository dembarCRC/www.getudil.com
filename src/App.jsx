 };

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
            <p className="text-sm font-medium">{userJoinDate.toLocaleDateString()}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600 font-medium">{t.activeListings}</p>
            <p className="text-3xl font-bold text-blue-700">{myListings.length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600 font-medium">{t.totalRevenue}</p>
            <p className="text-3xl font-bold text-green-700">${getAnalyticsData().totalRevenue.toFixed(2)}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600 font-medium">{t.offers}</p>
            <p className="text-3xl font-bold text-purple-700">{getMyReceivedOffers().length}</p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <p className="text-sm text-orange-600 font-medium">{t.messages}</p>
            <p className="text-3xl font-bold text-orange-700">{getConversations().length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">{t.myListings}</h2>
        {myListings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">{t.noMyListings}</p>
            <button onClick={() => setView('create')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 inline-flex items-center gap-2"><Plus size={20} />{t.createListing}</button>
          </div>
        ) : (
          <div className="space-y-4">
            {myListings.map(listing => {
              const inv = getInventoryForListing(listing.id);
              return (
                <div key={listing.id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{listing.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{listing.description}</p>
                      <div className="flex items-center gap-4 mb-2">
                        <p className="font-bold text-blue-600">${listing.price}</p>
                        {inv.trackInventory && (
                          <span className={`text-xs px-2 py-1 rounded ${inv.stock <= inv.lowStockThreshold ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                            {t.stockLevel}: {inv.stock}
                          </span>
                        )}
                        <span className="text-xs text-gray-500">{listingViews[listing.id] || 0} {t.views}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      {inv.trackInventory && (
                        <button onClick={() => { setSelectedInventoryListing(listing); setShowInventoryModal(true); }} className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm flex items-center gap-1">
                          <Package size={16} />{t.inventory}
                        </button>
                      )}
                      <button onClick={() => { setEditingListing(listing); setView('create'); }} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm">{t.edit}</button>
                      <button onClick={() => handleDeleteListing(listing.id)} className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm">{t.delete}</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  const MyPurchasesView = () => {
    const myPurchases = getMyPurchases();
    
    return (
      <div className="max-w-6xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2"><ShoppingBag size={32} /> {t.myPurchases}</h1>
          <p className="text-gray-600">{myPurchases.length} {t.results}</p>
        </div>
        
        {myPurchases.length === 0 ? (
          <div className="bg-white p-12 rounded-lg shadow-lg text-center">
            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 mb-4">{t.noPurchases}</p>
            <button onClick={() => setView('browse')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">{t.browse}</button>
          </div>
        ) : (
          <div className="space-y-4">
            {myPurchases.map(purchase => {
              const listing = listings.find(l => l.id === purchase.listingId);
              const transaction = getPurchaseTransaction(purchase.id);
              
              return (
                <div key={purchase.id} className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{purchase.listingTitle}</h3>
                      <p className="text-sm text-gray-600">{t.postedBy}: {purchase.sellerEmail}</p>
                      <p className="text-xs text-gray-500 mt-1">{t.purchaseDate}: {new Date(purchase.purchaseDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">${purchase.amount}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${purchase.status === 'processing' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{purchase.status}</span>
                    </div>
                  </div>
                  
                  {transaction && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <p className="text-sm font-medium mb-2">Escrow Status</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><span className="text-gray-600">{t.totalReleased}:</span> <span className="font-bold text-green-600">${transaction.releasedAmount.toFixed(2)}</span></div>
                        <div><span className="text-gray-600">{t.escrowRemaining}:</span> <span className="font-bold text-purple-600">${transaction.remainingAmount.toFixed(2)}</span></div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    {listing && <button onClick={() => setSelectedListing(listing)} className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg hover:bg-blue-200">{t.viewDetails}</button>}
                    {transaction && transaction.status === 'held' && (
                      <>
                        <button onClick={() => releaseEscrowPayment(transaction.id)} className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">✓ {t.releasePayment}</button>
                        <button onClick={() => { setSelectedTransaction(transaction); setShowPartialReleaseModal(true); }} className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">💵 {t.partialRelease}</button>
                        <button onClick={() => { setSelectedTransaction(transaction); setShowMilestoneModal(true); }} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{t.milestones}</button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const AnalyticsView = () => {
    const stats = getAnalyticsData();
    const invStats = getInventoryStats();
    const topListings = myListings.map(l => ({ ...l, views: listingViews[l.id] || 0 })).sort((a, b) => b.views - a.views).slice(0, 5);

    return (
      <div className="max-w-6xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2"><TrendingUp size={32} />{t.analytics}</h1>
          <p className="text-gray-600">{t.analytics}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.totalRevenue}</p>
            <p className="text-3xl font-bold text-green-600">${stats.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.views}</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalViews}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-sm text-gray-600 mb-1">{t.conversionRate}</p>
            <p className="text-3xl font-bold text-purple-600">{stats.conversionRate}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">{t.topListings}</h2>
            {topListings.length === 0 ? (
              <p className="text-gray-500 text-center py-8">{t.noListings}</p>
            ) : (
              <div className="space-y-3">
                {topListings.map((listing, idx) => (
                  <div key={listing.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    <span className="text-2xl font-bold text-gray-300">#{idx + 1}</span>
                    <div className="flex-1">
                      <p className="font-bold">{listing.title}</p>
                      <p className="text-sm text-gray-600">${listing.price}</p>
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

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">{t.inventoryManagement}</h2>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-600 mb-1">{t.activeListings}</p>
                <p className="text-2xl font-bold text-blue-700">{invStats.trackedListings}</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <p className="text-sm text-red-600 mb-1">{t.lowStockItems}</p>
                <p className="text-2xl font-bold text-red-700">{invStats.lowStockItems}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-600 mb-1">{t.totalValue}</p>
                <p className="text-2xl font-bold text-green-700">${invStats.totalInventoryValue.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const MessagesView = () => {
    const conversations = getConversations();

    return (
      <div className="max-w-6xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2"><MessageSquare size={32} />{t.myMessages}</h1>
          <p className="text-gray-600">{conversations.length} {t.messages}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg">
          {conversations.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <MessageSquare size={64} className="mx-auto mb-4 text-gray-300" />
              <p>{t.noMessages}</p>
            </div>
          ) : (
            <div className="divide-y">
              {conversations.map((conv, idx) => {
                const listing = listings.find(l => l.id === conv.listingId);
                return (
                  <div key={idx} onClick={() => { setSelectedConversation({ listing, recipientEmail: conv.otherUser }); setShowMessageModal(true); }} className="p-4 hover:bg-gray-50 cursor-pointer transition">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{listing?.title}</h3>
                        <p className="text-sm text-gray-600">{conv.otherUser}</p>
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{conv.unreadCount}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 truncate">{conv.lastMessage.text}</p>
                    <p className="text-xs text-gray-400 mt-1">{getTimeAgo(conv.lastMessage.createdAt)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==================== MAIN COMPONENT RETURN ====================
  
  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />
      {showOfferModal && selectedListing && <OfferModal listing={selectedListing} onClose={() => setShowOfferModal(false)} />}
      {showServiceRequestModal && selectedListing && <ServiceRequestModal listing={selectedListing} onClose={() => setShowServiceRequestModal(false)} />}
      {showPartialReleaseModal && selectedTransaction && <PartialReleaseModal transaction={selectedTransaction} onClose={() => setShowPartialReleaseModal(false)} />}
      {showGuestCheckoutModal && <GuestCheckoutModal onClose={() => setShowGuestCheckoutModal(false)} />}
      {showBundleModal && <BundleModal onClose={() => setShowBundleModal(false)} />}
      {showMilestoneModal && selectedTransaction && <MilestoneModal transaction={selectedTransaction} onClose={() => setShowMilestoneModal(false)} />}
      {showMessageModal && selectedConversation && <MessageModal listing={selectedConversation.listing} recipientEmail={selectedConversation.recipientEmail} onClose={() => setShowMessageModal(false)} />}
      {showInventoryModal && selectedInventoryListing && <InventoryModal listing={selectedInventoryListing} onClose={() => setShowInventoryModal(false)} />}
      {showVerificationModal && <VerificationModal onClose={() => setShowVerificationModal(false)} />}
      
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
                <button onClick={() => setView('escrow')} className="px-4 py-2 rounded-lg hover:bg-gray-100">🔐</button>
                <button onClick={() => setShowVerificationModal(true)} className="px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-1"><Award size={18} /></button>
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
                  <button onClick={() => { setView('escrow'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">🔐 {t.escrow}</button>
                  <button onClick={() => { setShowVerificationModal(true); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.verification}</button>
                  <button onClick={() => { setLang(lang === 'en' ? 'es' : 'en'); setShowMobileMenu(false); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{lang === 'en' ? 'ES' : 'EN'}</button>
                  <button onClick={() => { setCurrentUser(null); setView('browse'); setShowMobileMenu(false); setSelectedListing(null); }} className="px-4 py-2 rounded-lg hover:bg-gray-100 text-left">{t.logout}</button>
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
        {view === 'escrow' && (currentUser || guestEmail) && (
          <div className="max-w-6xl mx-auto mt-8">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-lg shadow-lg mb-6">
              <h1 className="text-3xl font-bold mb-2">🔐 {t.escrow} & Blockchain</h1>
              <p className="text-purple-100">{t.escrow}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">{t.transactions}</h2>
              {getMyEscrowTransactions().length === 0 ? (
                <div className="text-center py-12"><p className="text-gray-500">{t.noListings}</p></div>
              ) : (
                <div className="space-y-4">
                  {getMyEscrowTransactions().map(tx => {
                    const isBuyer = tx.buyer === (currentUser?.email || guestEmail);
                    
                    return (
                      <div key={tx.id} className="border-2 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div><h3 className="text-xl font-bold">{tx.listingTitle}</h3><p className="text-sm text-gray-600">{isBuyer ? `${t.to}: ${tx.seller}` : `${t.from}: ${tx.buyer}`}</p></div>
                          <div className="text-right"><p className="text-3xl font-bold text-green-600">${tx.amount}</p><span className={`text-xs px-3 py-1 rounded-full ${tx.status === 'held' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{t[tx.status]}</span></div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div><p className="text-gray-600">{t.totalReleased}:</p><p className="font-bold text-green-600">${tx.releasedAmount.toFixed(2)}</p></div>
                            <div><p className="text-gray-600">{t.remaining}:</p><p className="font-bold text-purple-600">${tx.remainingAmount.toFixed(2)}</p></div>
                          </div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-lg mb-4 text-xs">
                          <p className="font-mono mb-1">TX: {tx.txHash.substring(0, 20)}...</p>
                          <p className="text-gray-600">Block: {tx.blockNumber} • {tx.confirmations} confirmations</p>
                        </div>
                        {tx.partialReleases && tx.partialReleases.length > 0 && (
                          <div className="mb-4">
                            <h4 className="font-bold text-sm mb-2">{t.totalReleased}</h4>
                            <div className="space-y-1">
                              {tx.partialReleases.map((release, idx) => (
                                <div key={release.id} className="flex justify-between text-sm bg-green-50 p-2 rounded">
                                  <span>Release #{idx + 1}</span>
                                  <span className="font-bold text-green-600">${release.amount.toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {isBuyer && tx.status === 'held' && (
                          <div className="flex gap-3">
                            <button onClick={() => releaseEscrowPayment(tx.id)} className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">✓ {t.releasePayment}</button>
                            <button onClick={() => { setSelectedTransaction(tx); setShowPartialReleaseModal(true); }} className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">💵 {t.partialRelease}</button>
                            <button onClick={() => { setSelectedTransaction(tx); setShowMilestoneModal(true); }} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{t.milestones}</button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IgotsMarketplace;
                    import React, { useState, useMemo, useCallback } from 'react';
import { Search, Plus, MapPin, Tag, Globe, LogOut, X, Heart, CheckCircle, XCircle, Info, ShoppingBag, Menu, Send, Package, TrendingUp, MessageSquare, Award } from 'lucide-react';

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
  const [vendorBadges, setVendorBadges] = useState({
    'demo@user.com': ['verified', 'insured', 'local'],
    'dev@example.com': ['verified'],
    'pizzachef@example.com': ['verified', 'local']
  });
  const [inventory, setInventory] = useState({
    1: { stock: 5, lowStockThreshold: 3, trackInventory: true },
    2: { stock: null, lowStockThreshold: null, trackInventory: false },
    3: { stock: 12, lowStockThreshold: 5, trackInventory: true }
  });
  const [inventoryHistory, setInventoryHistory] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [verificationRequests, setVerificationRequests] = useState([]);
  const [listingViews, setListingViews] = useState({ 1: 45, 2: 23, 3: 67 });
  
  // Modal states
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showServiceRequestModal, setShowServiceRequestModal] = useState(false);
  const [showPartialReleaseModal, setShowPartialReleaseModal] = useState(false);
  const [showGuestCheckoutModal, setShowGuestCheckoutModal] = useState(false);
  const [showBundleModal, setShowBundleModal] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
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

  // ==================== TRANSLATIONS ====================
  const translations = {
    en: {
      appName: 'igots.it', tagline: 'Get what you need, sell what you have', login: 'Login', register: 'Register', logout: 'Logout', search: 'Search...', location: 'Location', category: 'Category', allCategories: 'All Categories', createListing: 'Create Listing', browse: 'Browse', myListings: 'My Listings', myProfile: 'My Profile', myFavorites: 'My Favorites', myPurchases: 'My Purchases', inventory: 'Inventory', analytics: 'Analytics', messages: 'Messages', verification: 'Verification', justNow: 'Just now',
      categories: { electronics: 'Electronics & Tech', home: 'Home & Garden', food: 'Food & Beverage', 'services-pro': 'Professional Services', 'services-personal': 'Personal Services', fashion: 'Fashion & Apparel', other: 'Other' },
      listingType: 'Listing Type', product: 'Product', service: 'Service', both: 'Product + Service', title: 'Title', description: 'Description', price: 'Price', submit: 'Post Listing', cancel: 'Cancel', viewDetails: 'View Details', contactSeller: 'Contact Seller', postedBy: 'Posted by', email: 'Email', password: 'Password', noListings: 'No listings found', welcomeMsg: '👋 Welcome! Browse and buy as guest, or login to sell.', backToBrowse: '← Back to Browse', loginHint: '💡 Demo password: demo123', save: 'Save Changes', dashboard: 'Dashboard', escrow: 'Escrow', makeOffer: 'Make Offer', requestService: 'Request Service', verifiedVendor: 'Verified', insuredProvider: 'Insured', localStock: 'Local', releasePayment: 'Release Payment', partialRelease: 'Partial Release', totalAmount: 'Total Amount', remaining: 'Remaining', bundleBuilder: 'Bundle Builder', addService: 'Add Service', bundlePrice: 'Bundle Price', bundleIncludes: 'Bundle includes', removeService: 'Remove', serviceName: 'Service Name', servicePrice: 'Service Price', addToFavorites: 'Add to Favorites', favoriteAdded: 'Added to favorites!', favoriteRemoved: 'Removed from favorites', sortBy: 'Sort by', newest: 'Newest', oldest: 'Oldest', priceLowHigh: 'Price: Low to High', priceHighLow: 'Price: High to Low', clearFilters: 'Clear Filters', minPrice: 'Min', maxPrice: 'Max', showingResults: 'Showing', of: 'of', results: 'listings', offers: 'Offers', offerSent: 'Offer sent!', offerAccepted: 'Offer accepted!', offerRejected: 'Offer rejected', acceptOffer: 'Accept', rejectOffer: 'Reject', pending: 'Pending', from: 'From', to: 'To', yourOffer: 'Your Offer', sendOffer: 'Send Offer', listingPrice: 'Listing Price', offerMessage: 'Message (optional)', totalReleased: 'Total Released', escrowRemaining: 'Remaining', noPurchases: 'No purchases yet', purchaseDate: 'Purchase Date', guestCheckout: 'Guest Checkout', guestEmail: 'Email for order updates', proceedToCheckout: 'Proceed to Checkout', loginToCheckout: 'Login to Checkout', or: 'or', checkoutAsGuest: 'Checkout as Guest', asap: 'ASAP', scheduled: 'Scheduled', deliveryAddress: 'Delivery Address', specialInstructions: 'Special Instructions', sendRequest: 'Send Request', requestSent: 'Request sent!', held: 'Held', released: 'Released', releaseAmount: 'Release Amount', releasePartial: 'Release Partial', partialReleased: 'Partial payment released!', activeListings: 'Active Listings', totalRevenue: 'Total Revenue', transactions: 'Transactions', edit: 'Edit', delete: 'Delete', memberSince: 'Member since', noMyListings: 'You haven\'t created any listings yet', confirmDelete: 'Are you sure you want to delete this listing?', listingCreated: 'Listing created!', listingUpdated: 'Listing updated!', listingDeleted: 'Listing deleted!', typeMessage: 'Type your message...', sendMessage: 'Send Message', noMessages: 'No messages yet', messageSent: 'Message sent!', myMessages: 'My Messages', unread: 'Unread', stockLevel: 'Stock Level', currentStock: 'Current Stock', lowStockThreshold: 'Low Stock Alert', trackInventory: 'Track Inventory', updateStock: 'Update Stock', addStock: 'Add Stock', removeStock: 'Remove Stock', reason: 'Reason', sale: 'Sale', restock: 'Restock', adjustment: 'Adjustment', stockUpdated: 'Stock updated!', inventoryManagement: 'Inventory Management', lowStockItems: 'Low Stock Items', totalValue: 'Total Value', views: 'Views', conversionRate: 'Conversion Rate', dailyViews: 'Daily Views', topListings: 'Top Listings', requestVerification: 'Request Verification', verifyAccount: 'Verify Your Account', badgeType: 'Badge Type', verificationSubmitted: 'Verification request submitted!', milestones: 'Milestones', createMilestones: 'Create Milestones', milestoneTitle: 'Milestone Title', milestoneAmount: 'Amount', addMilestone: 'Add Milestone', proposeMilestones: 'Propose Milestones', releaseMilestone: 'Release', milestonesProposed: 'Milestones proposed!', milestoneReleased: 'Milestone released!', completed: 'Completed', loginSuccess: 'Welcome back!', registerSuccess: 'Account created!'
    },
    es: {
      appName: 'igots.it', tagline: 'Consigue lo que necesitas, vende lo que tienes', login: 'Iniciar Sesión', register: 'Registrarse', logout: 'Cerrar Sesión', search: 'Buscar...', location: 'Ubicación', category: 'Categoría', allCategories: 'Todas', createListing: 'Crear Anuncio', browse: 'Explorar', myListings: 'Mis Anuncios', myProfile: 'Mi Perfil', myFavorites: 'Favoritos', myPurchases: 'Mis Compras', inventory: 'Inventario', analytics: 'Analíticas', messages: 'Mensajes', verification: 'Verificación', justNow: 'Justo ahora',
      categories: { electronics: 'Electrónica', home: 'Hogar', food: 'Comida', 'services-pro': 'Servicios Pro', 'services-personal': 'Servicios', fashion: 'Moda', other: 'Otro' },
      welcomeMsg: '👋 ¡Bienvenido! Explora y compra como invitado, o inicia sesión para vender.', noPurchases: 'No hay compras aún', purchaseDate: 'Fecha de Compra', guestCheckout: 'Checkout Invitado', guestEmail: 'Email para actualizaciones', proceedToCheckout: 'Proceder', loginToCheckout: 'Iniciar Sesión', or: 'o', checkoutAsGuest: 'Checkout Invitado', loginHint: '💡 Contraseña demo: demo123', backToBrowse: '← Volver', bundleIncludes: 'Incluye', bundlePrice: 'Precio Total', makeOffer: 'Hacer Oferta', requestService: 'Solicitar', releasePayment: 'Liberar Pago', partialRelease: 'Pago Parcial', offerSent: 'Oferta enviada!', favoriteAdded: 'Agregado!', listingCreated: 'Anuncio creado!', verifiedVendor: 'Verificado', insuredProvider: 'Asegurado', localStock: 'Local', messageSent: 'Mensaje enviado!', stockUpdated: 'Stock actualizado!', verificationSubmitted: 'Solicitud enviada!', milestonesProposed: 'Hitos propuestos!', milestoneReleased: 'Hito liberado!', loginSuccess: '¡Bienvenido!', registerSuccess: '¡Cuenta creada!'
    }
  };

  const InventoryModal = ({ listing, onClose }) => {
    const inv = getInventoryForListing(listing.id);
    const [adjustAmount, setAdjustAmount] = useState('');
    const [adjustReason, setAdjustReason] = useState('sale');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between mb-4"><h2 className="text-2xl font-bold">{t.inventoryManagement}</h2><button onClick={onClose}><X size={24} /></button></div>
          
          <div className="mb-4">
            <p className="text-sm font-medium mb-1">{listing.title}</p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-600 mb-1">{t.currentStock}</p>
              <p className="text-3xl font-bold text-blue-700">{inv.stock || 0}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t.lowStockThreshold}</label>
              <input type="number" className="w-full px-4 py-2 border rounded-lg" value={inv.lowStockThreshold || ''} onChange={(e) => updateInventory(listing.id, { lowStockThreshold: parseInt(e.target.value) || 0 })} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">{t.updateStock}</label>
              <div className="flex gap-2 mb-2">
                <input type="number" className="flex-1 px-4 py-2 border rounded-lg" placeholder="Amount" value={adjustAmount} onChange={(e) => setAdjustAmount(e.target.value)} />
                <select className="px-4 py-2 border rounded-lg" value={adjustReason} onChange={(e) => setAdjustReason(e.target.value)}>
                  <option value="sale">{t.sale}</option>
                  <option value="restock">{t.restock}</option>
                  <option value="adjustment">{t.adjustment}</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { adjustStock(listing.id, parseInt(adjustAmount) || 0, adjustReason); setAdjustAmount(''); }} disabled={!adjustAmount} className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-300">{t.addStock}</button>
                <button onClick={() => { adjustStock(listing.id, -(parseInt(adjustAmount) || 0), adjustReason); setAdjustAmount(''); }} disabled={!adjustAmount} className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-300">{t.removeStock}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const VerificationModal = ({ onClose }) => {
    const [selectedBadge, setSelectedBadge] = useState('verified');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between mb-4"><h2 className="text-2xl font-bold">{t.requestVerification}</h2><button onClick={onClose}><X size={24} /></button></div>
          
          <div className="space-y-3 mb-6">
            {['verified', 'insured', 'local'].map(badge => {
              const badgeInfo = getBadgeInfo(badge);
              return (
                <div key={badge} onClick={() => setSelectedBadge(badge)} className={`p-4 border-2 rounded-lg cursor-pointer transition ${selectedBadge === badge ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{badgeInfo.icon}</span>
                    <div>
                      <p className="font-bold">{badgeInfo.name}</p>
                      <p className="text-sm text-gray-600">{t.verification}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={() => requestVerificationBadge(selectedBadge)} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
            <Award size={20} />{t.requestVerification}
          </button>
        </div>
      </div>
    );
  };

  // ==================== VIEW COMPONENTS ====================

  const CreateListingView = () => {
    const currentListing = editingListing || newListing;
    const canAddBundles = currentListing.type === 'product' || currentListing.type === 'both';

    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">{editingListing ? t.edit : t.createListing}</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">{t.listingType}</label>
            <select className="w-full px-4 py-2 border rounded-lg" value={currentListing.type} onChange={(e) => editingListing ? setEditingListing({...editingListing, type: e.target.value}) : setNewListing({...newListing, type: e.target.value})}>
              <option value="product">{t.product}</option>
              <option value="service">{t.service}</option>
              <option value="both">{t.both}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.category}</label>
            <select className="w-full px-4 py-2 border rounded-lg" value={currentListing.category} onChange={(e) => editingListing ? setEditingListing({...editingListing, category: e.target.value}) : setNewListing({...newListing, category: e.target.value})}>
              {Object.keys(t.categories).map(key => <option key={key} value={key}>{t.categories[key]}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.title}</label>
            <input type="text" className="w-full px-4 py-2 border rounded-lg" value={currentListing.title} onChange={(e) => editingListing ? setEditingListing({...editingListing, title: e.target.value}) : setNewListing({...newListing, title: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.description}</label>
            <textarea className="w-full px-4 py-2 border rounded-lg" rows="4" value={currentListing.description} onChange={(e) => editingListing ? setEditingListing({...editingListing, description: e.target.value}) : setNewListing({...newListing, description: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.price} ($)</label>
            <input type="number" step="0.01" className="w-full px-4 py-2 border rounded-lg" value={currentListing.price} onChange={(e) => editingListing ? setEditingListing({...editingListing, price: e.target.value}) : setNewListing({...newListing, price: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.location}</label>
            <input type="text" className="w-full px-4 py-2 border rounded-lg" value={currentListing.location} onChange={(e) => editingListing ? setEditingListing({...editingListing, location: e.target.value}) : setNewListing({...newListing, location: e.target.value})} placeholder="San José, Heredia, etc." />
          </div>

          {canAddBundles && (
            <div className="border-t pt-4">
              <h3 className="font-bold mb-3">📦 {t.bundleBuilder}</h3>
              {currentListing.bundledServices && currentListing.bundledServices.length > 0 && (
                <div className="mb-3 space-y-2">
                  {currentListing.bundledServices.map(service => (
                    <div key={service.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                      <span className="text-sm">{service.name} - ${service.price}</span>
                      <button onClick={() => removeBundleService(service.id)} className="text-red-600 text-sm hover:text-red-800">{t.removeService}</button>
                    </div>
                  ))}
                </div>
              )}
              <button onClick={() => setShowBundleModal(true)} className="w-full bg-purple-100 text-purple-700 py-2 rounded-lg hover:bg-purple-200 flex items-center justify-center gap-2">
                <Plus size={18} /> {t.addService}
              </button>
            </div>
          )}

          <div className="flex gap-4">
            <button onClick={editingListing ? handleUpdateListing : handleCreateListing} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{editingListing ? t.save : t.submit}</button>
            <button onClick={() => { setEditingListing(null); setView(editingListing ? 'myListings' : 'browse'); }} className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300">{t.cancel}</button>
          </div>
        </div>
      </div>
    );
  };

  const t = useMemo(() => translations[lang], [lang]);

  // ==================== HELPER FUNCTIONS ====================
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(toast => toast.id !== id)), 3000);
  };

  const generateTransactionHash = () => '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  const generateWalletAddress = () => '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return t.justNow || 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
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

  // Badge Functions
  const getBadgeInfo = (badgeType) => {
    const badges = {
      verified: { name: t.verifiedVendor, icon: '✓', color: 'bg-green-100 text-green-800 border-green-300' },
      insured: { name: t.insuredProvider, icon: '🛡️', color: 'bg-blue-100 text-blue-800 border-blue-300' },
      local: { name: t.localStock, icon: '📍', color: 'bg-purple-100 text-purple-800 border-purple-300' }
    };
    return badges[badgeType] || null;
  };

  const getVendorBadges = (email) => vendorBadges[email] || [];
  const hasVerificationBadge = (email) => getVendorBadges(email).includes('verified');

  const VendorBadge = ({ badgeType, size = 'sm' }) => {
    const badge = getBadgeInfo(badgeType);
    if (!badge) return null;
    const sizeClasses = { xs: 'text-xs px-1.5 py-0.5', sm: 'text-xs px-2 py-1', md: 'text-sm px-3 py-1' };
    return <span className={`inline-flex items-center gap-1 rounded-full border font-medium ${badge.color} ${sizeClasses[size]}`}><span>{badge.icon}</span><span>{badge.name}</span></span>;
  };

  const VendorBadges = ({ email, size = 'sm' }) => {
    const badges = getVendorBadges(email);
    if (badges.length === 0) return null;
    return <div className="flex items-center gap-1 flex-wrap">{badges.map((badge, idx) => <VendorBadge key={idx} badgeType={badge} size={size} />)}</div>;
  };

  // ==================== AUTH FUNCTIONS ====================
  const handleLogin = () => {
    if (authForm.email && authForm.password === 'demo123') {
      setCurrentUser({ email: authForm.email });
      setAuthForm({ email: '', password: '' });
      setView('browse');
      showToast(t.loginSuccess, 'success');
    } else {
      alert(t.loginHint);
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
      showToast(t.favoriteRemoved, 'info');
    } else {
      setFavorites([...favorites, listingId]);
      showToast(t.favoriteAdded, 'success');
    }
  };

  const isFavorite = (listingId) => favorites.includes(listingId);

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
    const offerAmountValue = document.getElementById('offer-amount')?.value;
    const offerMessageValue = document.getElementById('offer-message')?.value;
    
    if (!offerAmountValue || parseFloat(offerAmountValue) <= 0) return;
    
    const offer = {
      id: offers.length + 1,
      listingId,
      fromUser: currentUser?.email || guestEmail,
      toUser: listings.find(l => l.id === listingId).seller,
      amount: parseFloat(offerAmountValue),
      message: offerMessageValue,
      status: 'pending',
      createdAt: new Date(),
      isGuest: !currentUser
    };
    
    setOffers([...offers, offer]);
    setShowOfferModal(false);
    showToast(t.offerSent, 'success');
  };

  const handleAcceptOffer = (offerId) => {
    const offer = offers.find(o => o.id === offerId);
    const listing = listings.find(l => l.id === offer.listingId);
    
    setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'accepted' } : o));
    
    const purchase = {
      id: purchases.length + 1,
      offerId,
      listingId: offer.listingId,
      listingTitle: listing.title,
      buyerEmail: offer.fromUser,
      sellerEmail: offer.toUser,
      amount: offer.amount,
      purchaseDate: new Date(),
      status: 'processing'
    };
    setPurchases([...purchases, purchase]);
    createEscrowTransaction(offerId, listing, offer.amount, offer.fromUser);
    showToast(t.offerAccepted, 'success');
  };

  const handleRejectOffer = (offerId) => {
    setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'rejected' } : o));
    showToast(t.offerRejected, 'info');
  };

  const getMyReceivedOffers = () => offers.filter(o => o.toUser === currentUser?.email && o.status === 'pending');

  // ==================== PURCHASES ====================
  const getMyPurchases = () => {
    const userEmail = currentUser?.email || guestEmail;
    return purchases.filter(p => p.buyerEmail === userEmail);
  };

  const getPurchaseTransaction = (purchaseId) => {
    const purchase = purchases.find(p => p.id === purchaseId);
    if (!purchase) return null;
    return transactions.find(t => t.offerId === purchase.offerId);
  };

  // ==================== ESCROW & BLOCKCHAIN ====================
  const createEscrowTransaction = (offerId, listing, amount, buyerEmail = null) => {
    const txHash = generateTransactionHash();
    const blockNumber = 15000000 + Math.floor(Math.random() * 100000);
    
    const transaction = {
      id: Date.now(),
      offerId,
      listingId: listing.id,
      listingTitle: listing.title,
      buyerAddress: generateWalletAddress(),
      sellerAddress: generateWalletAddress(),
      amount,
      txHash,
      blockNumber,
      timestamp: new Date(),
      status: 'held',
      confirmations: 12,
      buyer: buyerEmail || currentUser?.email,
      seller: listing.seller,
      releasedAmount: 0,
      remainingAmount: amount,
      partialReleases: [],
      milestones: []
    };

    setTransactions(prev => [transaction, ...prev]);
    return transaction;
  };

  const releasePartialPayment = (transactionId, releaseAmount) => {
    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction || releaseAmount > transaction.remainingAmount) return;

    const newReleasedAmount = transaction.releasedAmount + releaseAmount;
    const newRemainingAmount = transaction.remainingAmount - releaseAmount;
    const partialRelease = { id: Date.now(), amount: releaseAmount, timestamp: new Date(), txHash: generateTransactionHash() };

    setTransactions(prev => prev.map(t => t.id === transactionId ? { 
      ...t, 
      releasedAmount: newReleasedAmount,
      remainingAmount: newRemainingAmount,
      status: newRemainingAmount === 0 ? 'released' : 'held',
      partialReleases: [...(t.partialReleases || []), partialRelease],
      releasedAt: newRemainingAmount === 0 ? new Date() : t.releasedAt
    } : t));

    showToast(t.partialReleased, 'success');
  };

  const releaseEscrowPayment = (transactionId) => {
    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction) return;
    releasePartialPayment(transactionId, transaction.remainingAmount);
  };

  const getMyEscrowTransactions = () => {
    const userEmail = currentUser?.email || guestEmail;
    return transactions.filter(t => t.buyer === userEmail || t.seller === userEmail);
  };

  // ==================== MILESTONE FUNCTIONS ====================
  const handleProposeMilestones = (transactionId, milestones) => {
    setTransactions(prev => prev.map(t => t.id === transactionId ? {
      ...t,
      milestones: milestones.map((m, idx) => ({
        id: Date.now() + idx,
        title: m.title,
        amount: parseFloat(m.amount),
        status: 'pending',
        proposedAt: new Date()
      }))
    } : t));
    setShowMilestoneModal(false);
    showToast(t.milestonesProposed, 'success');
  };

  const handleReleaseMilestone = (transactionId, milestoneId) => {
    const transaction = transactions.find(t => t.id === transactionId);
    const milestone = transaction?.milestones?.find(m => m.id === milestoneId);
    if (!milestone) return;

    setTransactions(prev => prev.map(t => t.id === transactionId ? {
      ...t,
      milestones: t.milestones.map(m => m.id === milestoneId ? { ...m, status: 'completed', completedAt: new Date() } : m)
    } : t));

    releasePartialPayment(transactionId, milestone.amount);
    showToast(t.milestoneReleased, 'success');
  };

  // ==================== SERVICE REQUESTS ====================
  const handleSendServiceRequest = (listingId, requestData) => {
    const listing = listings.find(l => l.id === listingId);
    const request = {
      id: Date.now(),
      listingId,
      listingTitle: listing.title,
      fromUser: currentUser?.email || guestEmail,
      toUser: listing.seller,
      timing: requestData.timing,
      scheduledDate: requestData.scheduledDate,
      scheduledTime: requestData.scheduledTime,
      address: requestData.address,
      instructions: requestData.instructions,
      status: 'pending',
      createdAt: new Date(),
      isGuest: !currentUser
    };
    
    setServiceRequests(prev => [request, ...prev]);
    setShowServiceRequestModal(false);
    showToast(t.requestSent, 'success');
  };

  // ==================== MESSAGES ====================
  const handleSendMessage = (recipientEmail, listingId) => {
    const messageText = document.getElementById('message-input')?.value;
    if (!messageText || !messageText.trim()) return;

    const message = {
      id: Date.now(),
      fromUser: currentUser?.email || guestEmail,
      toUser: recipientEmail,
      listingId: listingId,
      text: messageText.trim(),
      createdAt: new Date(),
      read: false,
      isGuest: !currentUser
    };

    setMessages(prev => [...prev, message]);
    if (document.getElementById('message-input')) document.getElementById('message-input').value = '';
    showToast(t.messageSent, 'success');
  };

  const getConversations = () => {
    const userEmail = currentUser?.email || guestEmail;
    if (!userEmail) return [];
    
    const userMessages = messages.filter(m => m.fromUser === userEmail || m.toUser === userEmail);
    const convMap = new Map();
    
    userMessages.forEach(msg => {
      const otherUser = msg.fromUser === userEmail ? msg.toUser : msg.fromUser;
      const key = `${msg.listingId}-${otherUser}`;
      
      if (!convMap.has(key) || new Date(msg.createdAt) > new Date(convMap.get(key).lastMessage.createdAt)) {
        convMap.set(key, {
          listingId: msg.listingId,
          otherUser: otherUser,
          lastMessage: msg,
          unreadCount: userMessages.filter(m => m.toUser === userEmail && m.fromUser === otherUser && m.listingId === msg.listingId && !m.read).length
        });
      }
    });

    return Array.from(convMap.values()).sort((a, b) => new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt));
  };

  const getConversationMessages = (listingId, otherUser) => {
    const userEmail = currentUser?.email || guestEmail;
    return messages.filter(m => m.listingId === listingId && ((m.fromUser === userEmail && m.toUser === otherUser) || (m.fromUser === otherUser && m.toUser === userEmail))).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  };

  // ==================== INVENTORY ====================
  const getInventoryForListing = (listingId) => inventory[listingId] || { stock: null, lowStockThreshold: null, trackInventory: false };

  const updateInventory = (listingId, updates) => {
    setInventory(prev => ({ ...prev, [listingId]: { ...prev[listingId], ...updates } }));
  };

  const adjustStock = (listingId, adjustment, reason = 'adjustment') => {
    const current = getInventoryForListing(listingId);
    if (!current.trackInventory) return;

    const newStock = Math.max(0, (current.stock || 0) + adjustment);
    updateInventory(listingId, { stock: newStock });

    const historyEntry = {
      id: Date.now(),
      listingId,
      type: adjustment > 0 ? 'add' : 'remove',
      amount: Math.abs(adjustment),
      reason,
      previousStock: current.stock || 0,
      newStock,
      timestamp: new Date()
    };
    setInventoryHistory(prev => [historyEntry, ...prev]);
    showToast(t.stockUpdated, 'success');
  };

  const getInventoryStats = () => {
    const trackedListings = myListings.filter(l => getInventoryForListing(l.id).trackInventory);
    const lowStockItems = trackedListings.filter(l => {
      const inv = getInventoryForListing(l.id);
      return inv.stock !== null && inv.stock <= inv.lowStockThreshold;
    });

    const totalInventoryValue = trackedListings.reduce((sum, l) => {
      const inv = getInventoryForListing(l.id);
      return sum + (inv.stock || 0) * l.price;
    }, 0);

    return {
      trackedListings: trackedListings.length,
      lowStockItems: lowStockItems.length,
      totalInventoryValue,
      lowStockListings: lowStockItems
    };
  };

  // ==================== ANALYTICS ====================
  const getAnalyticsData = () => {
    const acceptedOffers = offers.filter(o => o.status === 'accepted' && myListings.some(l => l.id === o.listingId));
    const totalRevenue = acceptedOffers.reduce((sum, offer) => sum + offer.amount, 0);
    const totalSales = acceptedOffers.length;
    const totalListingViews = myListings.reduce((sum, listing) => sum + (listingViews[listing.id] || 0), 0);
    const conversionRate = totalListingViews > 0 ? (totalSales / totalListingViews * 100).toFixed(2) : 0;

    return {
      totalRevenue,
      totalSales,
      totalViews: totalListingViews,
      conversionRate
    };
  };

  // ==================== BUNDLE FUNCTIONS ====================
  const addBundleService = (serviceName, servicePrice) => {
    if (!serviceName || !servicePrice || parseFloat(servicePrice) <= 0) return;
    
    const newService = { id: Date.now(), name: serviceName, price: parseFloat(servicePrice) };
    
    if (editingListing) {
      setEditingListing({ ...editingListing, bundledServices: [...(editingListing.bundledServices || []), newService] });
    } else {
      setNewListing({ ...newListing, bundledServices: [...newListing.bundledServices, newService] });
    }
  };

  const removeBundleService = (serviceId) => {
    if (editingListing) {
      setEditingListing({ ...editingListing, bundledServices: editingListing.bundledServices.filter(s => s.id !== serviceId) });
    } else {
      setNewListing({ ...newListing, bundledServices: newListing.bundledServices.filter(s => s.id !== serviceId) });
    }
  };

  // ==================== VERIFICATION ====================
  const requestVerificationBadge = (badgeType) => {
    const request = { id: Date.now(), email: currentUser.email, badgeType, status: 'pending', createdAt: new Date() };
    setVerificationRequests([...verificationRequests, request]);
    setShowVerificationModal(false);
    showToast(t.verificationSubmitted, 'success');
  };

  // ==================== UI COMPONENTS ====================
  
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

  // ==================== MODALS ====================

  const GuestCheckoutModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold">{t.guestCheckout}</h2>
          <button onClick={onClose} className="text-gray-500"><X size={24} /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">{t.guestEmail}</p>
        <input type="email" className="w-full px-4 py-2 border rounded-lg mb-4" placeholder={t.email} value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} />
        <button onClick={() => { if (guestEmail) { onClose(); setShowOfferModal(true); } }} disabled={!guestEmail} className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-300">{t.proceedToCheckout}</button>
        <div className="mt-4 text-center">
          <span className="text-sm text-gray-500">{t.or} </span>
          <button onClick={() => { onClose(); setView('login'); }} className="text-sm text-blue-600 hover:underline">{t.login}</button>
        </div>
      </div>
    </div>
  );

  const OfferModal = ({ listing, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold mb-4">{t.makeOffer}</h2>
        <div className="mb-4"><p className="text-sm text-gray-600">{t.listingPrice}</p><p className="text-2xl font-bold">${listing.price}</p></div>
        <input id="offer-amount" type="number" step="0.01" className="w-full px-4 py-2 border rounded-lg mb-4" placeholder={t.yourOffer} />
        <textarea id="offer-message" className="w-full px-4 py-2 border rounded-lg mb-4" rows="3" placeholder={t.offerMessage} />
        <div className="flex gap-3">
          <button onClick={() => { handleSendOffer(listing.id); onClose(); }} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{t.sendOffer}</button>
          <button onClick={onClose} className="flex-1 bg-gray-200 py-2 rounded-lg hover:bg-gray-300">{t.cancel}</button>
        </div>
      </div>
    </div>
  );

  const ServiceRequestModal = ({ listing, onClose }) => {
    const [timing, setTiming] = useState('asap');
    const [scheduledDate, setScheduledDate] = useState('');
    const [scheduledTime, setScheduledTime] = useState('');
    const [address, setAddress] = useState('');
    const [instructions, setInstructions] = useState('');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between items-start mb-4">
            <div><h2 className="text-2xl font-bold">{t.requestService}</h2><p className="text-sm text-gray-600">{listing.title}</p></div>
            <button onClick={onClose}><X size={24} /></button>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setTiming('asap')} className={`py-2 rounded-lg border-2 ${timing === 'asap' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}>⚡ {t.asap}</button>
              <button onClick={() => setTiming('scheduled')} className={`py-2 rounded-lg border-2 ${timing === 'scheduled' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}>📅 {t.scheduled}</button>
            </div>
            {timing === 'scheduled' && (
              <div className="grid grid-cols-2 gap-3">
                <input type="date" className="px-3 py-2 border rounded-lg" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} />
                <input type="time" className="px-3 py-2 border rounded-lg" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} />
              </div>
            )}
            <textarea className="w-full px-4 py-2 border rounded-lg" rows="2" placeholder={t.deliveryAddress} value={address} onChange={(e) => setAddress(e.target.value)} />
            <textarea className="w-full px-4 py-2 border rounded-lg" rows="2" placeholder={t.specialInstructions} value={instructions} onChange={(e) => setInstructions(e.target.value)} />
            <button onClick={() => { if (address) { handleSendServiceRequest(listing.id, { timing, scheduledDate, scheduledTime, address, instructions }); onClose(); } }} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">{t.sendRequest}</button>
          </div>
        </div>
      </div>
    );
  };

  const PartialReleaseModal = ({ transaction, onClose }) => {
    const [releaseAmount, setReleaseAmount] = useState('');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between mb-4"><h2 className="text-2xl font-bold">{t.partialRelease}</h2><button onClick={onClose}><X size={24} /></button></div>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="flex justify-between mb-2"><span className="text-sm">{t.totalAmount}:</span><span className="font-bold">${transaction.amount}</span></div>
            <div className="flex justify-between mb-2"><span className="text-sm">{t.totalReleased}:</span><span className="font-bold text-green-600">${transaction.releasedAmount.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-sm">{t.escrowRemaining}:</span><span className="font-bold text-purple-600">${transaction.remainingAmount.toFixed(2)}</span></div>
          </div>
          <input type="number" step="0.01" max={transaction.remainingAmount} className="w-full px-4 py-2 border rounded-lg mb-4" placeholder={t.releaseAmount} value={releaseAmount} onChange={(e) => setReleaseAmount(e.target.value)} />
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[25, 50, 75, 100].map(pct => (
              <button key={pct} onClick={() => setReleaseAmount((transaction.remainingAmount * pct / 100).toFixed(2))} className="py-2 border rounded-lg hover:bg-purple-50">{pct}%</button>
            ))}
          </div>
          <button onClick={() => { if (releaseAmount > 0 && releaseAmount <= transaction.remainingAmount) { releasePartialPayment(transaction.id, parseFloat(releaseAmount)); onClose(); } }} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">{t.releasePartial}</button>
        </div>
      </div>
    );
  };

  const BundleModal = ({ onClose }) => {
    const [serviceName, setServiceName] = useState('');
    const [servicePrice, setServicePrice] = useState('');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <div className="flex justify-between mb-4"><h2 className="text-2xl font-bold">{t.addService}</h2><button onClick={onClose}><X size={24} /></button></div>
          <div className="space-y-4">
            <input type="text" className="w-full px-4 py-2 border rounded-lg" placeholder={t.serviceName} value={serviceName} onChange={(e) => setServiceName(e.target.value)} />
            <input type="number" step="0.01" className="w-full px-4 py-2 border rounded-lg" placeholder={t.servicePrice} value={servicePrice} onChange={(e) => setServicePrice(e.target.value)} />
            <button onClick={() => { addBundleService(serviceName, servicePrice); setServiceName(''); setServicePrice(''); onClose(); }} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">{t.addService}</button>
          </div>
        </div>
      </div>
    );
  };

  const MilestoneModal = ({ transaction, onClose }) => {
    const [milestones, setMilestones] = useState([{ title: '', amount: '' }]);

    const addMilestoneField = () => {
      setMilestones([...milestones, { title: '', amount: '' }]);
    };

    const updateMilestone = (idx, field, value) => {
      const updated = [...milestones];
      updated[idx][field] = value;
      setMilestones(updated);
    };

    const totalMilestoneAmount = milestones.reduce((sum, m) => sum + (parseFloat(m.amount) || 0), 0);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between mb-4"><h2 className="text-2xl font-bold">{t.milestones}</h2><button onClick={onClose}><X size={24} /></button></div>
          
          {transaction.milestones && transaction.milestones.length > 0 ? (
            <div className="space-y-3 mb-4">
              <h3 className="font-bold">{t.milestones}</h3>
              {transaction.milestones.map(milestone => (
                <div key={milestone.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold">{milestone.title}</p>
                      <p className="text-sm text-gray-600">${milestone.amount}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${milestone.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{milestone.status}</span>
                  </div>
                  {milestone.status === 'pending' && transaction.buyer === (currentUser?.email || guestEmail) && (
                    <button onClick={() => handleReleaseMilestone(transaction.id, milestone.id)} className="w-full bg-green-600 text-white py-1 rounded text-sm mt-2">{t.releaseMilestone}</button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-blue-600 mb-1">{t.totalAmount}</p>
                <p className="text-2xl font-bold text-blue-700">${transaction.remainingAmount.toFixed(2)}</p>
              </div>

              <div className="space-y-3 mb-4">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="space-y-2">
                    <input type="text" className="w-full px-4 py-2 border rounded-lg" placeholder={`${t.milestoneTitle} ${idx + 1}`} value={milestone.title} onChange={(e) => updateMilestone(idx, 'title', e.target.value)} />
                    <input type="number" step="0.01" className="w-full px-4 py-2 border rounded-lg" placeholder={t.milestoneAmount} value={milestone.amount} onChange={(e) => updateMilestone(idx, 'amount', e.target.value)} />
                  </div>
                ))}
              </div>

              <button onClick={addMilestoneField} className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 mb-4 flex items-center justify-center gap-2">
                <Plus size={18} />{t.addMilestone}
              </button>

              <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <div className="flex justify-between">
                  <span className="text-sm">Total Milestones:</span>
                  <span className={`font-bold ${totalMilestoneAmount === transaction.remainingAmount ? 'text-green-600' : 'text-red-600'}`}>${totalMilestoneAmount.toFixed(2)}</span>
                </div>
              </div>

              <button onClick={() => handleProposeMilestones(transaction.id, milestones)} disabled={totalMilestoneAmount !== transaction.remainingAmount} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300">{t.proposeMilestones}</button>
            </>
          )}
        </div>
      </div>
    );
  };

  const MessageModal = ({ listing, recipientEmail, onClose }) => {
    const conversationMessages = getConversationMessages(listing.id, recipientEmail);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
          <div className="p-4 border-b flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold">{listing.title}</h2>
              <p className="text-sm text-gray-600">{t.to}: {recipientEmail}</p>
            </div>
            <button onClick={onClose} className="text-gray-500"><X size={24} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {conversationMessages.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>{t.noMessages}</p>
              </div>
            ) : (
              conversationMessages.map(msg => (
                <div key={msg.id} className={`flex ${msg.fromUser === (currentUser?.email || guestEmail) ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] px-4 py-2 rounded-lg ${msg.fromUser === (currentUser?.email || guestEmail) ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.fromUser === (currentUser?.email || guestEmail) ? 'text-blue-100' : 'text-gray-500'}`}>{getTimeAgo(msg.createdAt)}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input id="message-input" type="text" className="flex-1 px-4 py-2 border rounded-lg" placeholder={t.typeMessage} onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(recipientEmail, listing.id); }} />
              <button onClick={() => handleSendMessage(recipientEmail, listing.id)} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"><Send size={18} />{t.sendMessage}</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AuthView = ({ mode }) => (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">{mode === 'login' ? t.login : t.register}</h2>
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800 text-center">{t.loginHint}</div>
      <div className="space-y-4">
        <input type="email" className="w-full px-4 py-2 border rounded-lg" placeholder={t.email} value={authForm.email} onChange={(e) => setAuthForm({...authForm, email: e.target.value})} />
        <input type="password" className="w-full px-4 py-2 border rounded-lg" placeholder={t.password} value={authForm.password} onChange={(e) => setAuthForm({...authForm, password: e.target.value})} />
        <button onClick={mode === 'login' ? handleLogin : handleRegister} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{mode === 'login' ? t.login : t.register}</button>
      </div>
    </div>
  );

  const BrowseView = () => (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" placeholder={t.search} className="px-4 py-2 border rounded-lg" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <input type="text" placeholder={t.location} className="px-4 py-2 border rounded-lg" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} />
          <select className="px-4 py-2 border rounded-lg" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">{t.allCategories}</option>
            {Object.keys(t.categories).map(key => <option key={key} value={key}>{t.categories[key]}</option>)}
          </select>
          <select className="px-4 py-2 border rounded-lg" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">{t.newest}</option>
            <option value="oldest">{t.oldest}</option>
            <option value="priceLowHigh">{t.priceLowHigh}</option>
            <option value="priceHighLow">{t.priceHighLow}</option>
          </select>
        </div>
        {hasActiveFilters && (
          <button onClick={clearAllFilters} className="mt-3 px-4 py-2 text-sm bg-red-100 text-red-700 hover:bg-red-200 rounded-lg">{t.clearFilters}</button>
        )}
      </div>
      <p className="text-sm text-gray-600 mb-4">{t.showingResults} {sortedListings.length} {t.of} {listings.length} {t.results}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedListings.map(listing => (
          <div key={listing.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
            <div className={`w-full h-40 ${getCategoryColor(listing.category)} rounded-lg mb-3 flex items-center justify-center text-5xl`}>{getCategoryIcon(listing.category)}</div>
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-xl font-bold flex-1">{listing.title}</h3>
              {hasVerificationBadge(listing.seller) && <span className="text-green-600 text-xl ml-2">✓</span>}
            </div>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{listing.description}</p>
            <p className="text-2xl font-bold text-blue-600 mb-2">${listing.price}</p>
            <VendorBadges email={listing.seller} size="xs" />
            <button onClick={() => setSelectedListing(listing)} className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">{t.viewDetails}</button>
          </div>
        ))}
      </div>
    </div>
  );

  const ListingDetail = ({ listing }) => (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
      <button onClick={() => setSelectedListing(null)} className="mb-4 text-blue-600 hover:text-blue-800 font-medium">{t.backToBrowse}</button>
      <div className={`w-full h-64 ${getCategoryColor(listing.category)} rounded-lg mb-6 flex items-center justify-center text-6xl relative`}>
        {getCategoryIcon(listing.category)}
        {(currentUser || guestEmail) && (
          <button onClick={() => toggleFavorite(listing.id)} className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:shadow-xl">
            <Heart size={24} className={isFavorite(listing.id) ? "fill-red-500 text-red-500" : "text-gray-400"} />
          </button>
        )}
      </div>
      <div className="flex items-start justify-between mb-4">
        <h1 className="text-3xl font-bold flex-1">{listing.title}</h1>
      </div>
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">{t.postedBy}: {listing.seller}</p>
        <VendorBadges email={listing.seller} size="sm" />
      </div>
      <div className="mb-6">
        <p className="text-2xl font-bold text-blue-600 mb-4">${listing.price}</p>
        {listing.bundledServices && listing.bundledServices.length > 0 && (
          <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg">
            <h3 className="font-bold mb-2">📦 {t.bundleIncludes}</h3>
            <div className="space-y-1 mb-2">
              {listing.bundledServices.map((service, idx) => (
                <div key={idx} className="flex justify-between text-sm"><span>+ {service.name}</span><span className="font-medium">${service.price}</span></div>
              ))}
            </div>
            <div className="border-t pt-2 flex justify-between items-center"><span className="font-bold">{t.bundlePrice}:</span><span className="text-2xl font-bold text-blue-600">${calculateBundleTotal(listing).toFixed(2)}</span></div>
          </div>
        )}
        <p className="text-gray-700">{listing.description}</p>
      </div>
      <div className="flex gap-3 mb-4">
        {(!currentUser && !guestEmail) ? (
          <>
            <button onClick={() => setView('login')} className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium">{t.loginToCheckout}</button>
            <button onClick={() => { setSelectedListing(listing); setShowGuestCheckoutModal(true); }} className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-medium">{t.checkoutAsGuest}</button>
          </>
        ) : (currentUser?.email !== listing.seller || guestEmail) && (
          <>
            {(listing.type === 'service' || listing.type === 'both') && (
              <button onClick={() => { setSelectedListing(listing); setShowServiceRequestModal(true); }} className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">🚀 {t.requestService}</button>
            )}
            <button onClick={() => { setSelectedListing(listing); setShowOfferModal(true); }} className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">{t.makeOffer}</button>
            <button onClick={() => { setSelectedConversation({ listing, recipientEmail: listing.seller }); setShowMessageModal(true); }} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"><MessageSquare size={18} />{t.contactSeller}</button>
          </>
        )}
      </div>
    </div>
  );