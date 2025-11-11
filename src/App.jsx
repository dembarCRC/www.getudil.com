import { useState } from 'react';
import { Star, Shield, Package, Clock, CheckCircle, ArrowRight, X, Wallet, Building2 } from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [offer, setOffer] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);
  const [showVendorProfile, setShowVendorProfile] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [showEnterprise, setShowEnterprise] = useState(false);

  const listings = [
    { 
      id: 1, 
      title: "Homemade Pizza", 
      seller: "pizzaking@cr.com", 
      price: 15, 
      badges: ['Verified', 'Local'], 
      rating: 4.9, 
      reviews: 23,
      location: "San José, CR",
      bio: "Family recipe since 2018. Fresh daily. Same-day delivery in San José.",
      joined: "Jun 2024",
      completed: 87,
      reviewsList: [
        { from: "juan@cr.com", rating: 5, text: "Best pizza in town! Arrived hot.", date: "Nov 8" },
        { from: "maria@temp.com", rating: 4, text: "Good, but extra cheese was light.", date: "Nov 5" }
      ]
    },
    { 
      id: 2, 
      title: "Web Dev Setup", 
      seller: "dev@cr.com", 
      price: 80, 
      badges: ['Insured'], 
      rating: 5.0, 
      reviews: 12,
      location: "Heredia, CR",
      bio: "Full-stack dev. React + Node. 5+ years. Insured work.",
      joined: "Mar 2025",
      completed: 41,
      reviewsList: [
        { from: "startup@cr.com", rating: 5, text: "Delivered early. Clean code.", date: "Oct 30" }
      ]
    },
    { 
      id: 3, 
      title: "iPhone Repair", 
      seller: "fixit@cr.com", 
      price: 40, 
      badges: ['Verified', 'Insured'], 
      rating: 4.7, 
      reviews: 31,
      location: "Alajuela, CR",
      bio: "Official parts. 1-year warranty. 200+ repairs.",
      joined: "Jan 2025",
      completed: 203,
      reviewsList: [
        { from: "ana@cr.com", rating: 5, text: "Fixed in 30 mins!", date: "Nov 9" }
      ]
    }
  ];

  const StarRating = ({ rating }) => {
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className={
              i < full ? 'fill-yellow-400 text-yellow-400' :
              i === full && hasHalf ? 'fill-yellow-400 text-yellow-400 [clip-path:polygon(0%_0%,50%_0%,50%_100%,0%_100%)]' :
              'text-gray-300'
            }
          />
        ))}
        <span className="text-xs ml-1">{rating}</span>
      </div>
    );
  };

  return (
    <>
      {/* HEADER */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black">GetUDil</h1>
            <p className="text-sm opacity-90">Get U Dil. Bundle. Pay. Done.</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowEnterprise(true)}
              className="bg-white text-blue-600 px-3 py-1 rounded text-sm font-bold flex items-center gap-1"
            >
              <Building2 size={16} /> Enterprise
            </button>
            <a href="mailto:daniel@getudil.com" className="text-sm underline">daniel@getudil.com</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 py-12">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-2">Bundle. Pay. <span className="text-green-600">Dil.</span></h2>
          <p className="text-lg text-gray-700 mb-2">Product + service. Escrow holds. You release.</p>
          <p className="text-sm text-gray-600 mb-6">San José, CR • 3km radius. Local first.</p>
          <a href="#listings" className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold inline-flex items-center gap-2">
            Get U Dil <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* LISTINGS */}
      <section id="listings" className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">
        {listings.map(item => (
          <div key={item.id} className="border rounded-xl p-5 shadow-sm hover:shadow-md transition cursor-pointer"
               onClick={() => { setSelectedListing(item); setShowVendorProfile(true); }}>
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-40 mb-4" />
            <h3 className="font-bold text-lg">{item.title}</h3>
            <p className="text-xs text-gray-500 mb-1">{item.location}</p>
            <p className="text-sm text-gray-600 mb-2">by {item.seller.split('@')[0]}</p>

            {/* BADGES */}
            <div className="flex gap-1 mb-2">
              {item.badges.map(b => (
                <span key={b} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full flex items-center gap-1">
                  {b === 'Verified' && <Shield size={12} />}
                  {b === 'Insured' && <Package size={12} />}
                  {b === 'Local' && <Clock size={12} />}
                  {b}
                </span>
              ))}
            </div>

            {/* RATING */}
            <div className="flex items-center gap-1 text-sm mb-3">
              <StarRating rating={item.rating} />
              <span className="text-gray-600">({item.reviews})</span>
            </div>

            {/* PRICE + CTA */}
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold">${item.price}</span>
              <span className="text-sm text-green-600 font-bold">Click to Dil →</span>
            </div>
          </div>
        ))}
      </section>

      {/* VENDOR PROFILE MODAL */}
      {showVendorProfile && selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{selectedListing.title}</h3>
                <p className="text-sm text-gray-600">{selectedListing.location}</p>
              </div>
              <button onClick={() => setShowVendorProfile(false)}><X size={20} /></button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gray-300 border-2 border-dashed rounded-full w-16 h-16" />
              <div>
                <div className="flex items-center gap-1">
                  <StarRating rating={selectedListing.rating} />
                  <span className="text-sm">({selectedListing.reviews})</span>
                </div>
                <p className="text-xs text-gray-600">Member since {selectedListing.joined}</p>
              </div>
            </div>

            <p className="text-sm mb-4">{selectedListing.bio}</p>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-gray-600">Dils Completed</p>
                <p className="font-bold">{selectedListing.completed}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-gray-600">Response Time</p>
                <p className="font-bold">&lt; 1 hour</p>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-bold text-sm mb-2">Recent Reviews</h4>
              {selectedListing.reviewsList.map((r, i) => (
                <div key={i} className="border-b pb-2 mb-2 last:border-0">
                  <div className="flex justify-between items-start">
                    <p className="font-medium text-sm">{r.from.split('@')[0]}</p>
                    <StarRating rating={r.rating} />
                  </div>
                  <p className="text-xs text-gray-600">{r.text}</p>
                  <p className="text-xs text-gray-500">{r.date}</p>
                </div>
              ))}
            </div>

            <button 
              onClick={() => { setShowOffer(true); setShowVendorProfile(false); }}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-bold"
            >
              Make Dil → Escrow
            </button>
          </div>
        </div>
      )}

      {/* OFFER MODAL */}
      {showOffer && selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Make Your Dil</h3>
            
            <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="bg-gray-300 border-2 border-dashed rounded-full w-12 h-12" />
              <div>
                <input
                  type="email"
                  placeholder="Your email (guest)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm p-1 border-b focus:outline-none"
                />
                <p className="text-xs text-gray-600">Guest buyer • First dil</p>
              </div>
            </div>

            <p className="text-sm mb-2">For: <strong>{selectedListing.title}</strong></p>
            <input
              type="number"
              placeholder="Your offer ($)"
              value={offer}
              onChange={(e) => setOffer(e.target.value)}
              className="w-full p-3 border rounded-lg mb-2"
            />
            <p className="text-xs text-gray-500 mb-4">Fee: 1% (${(offer * 0.01).toFixed(2) || '0.00'} on ${offer || '0'} dil)</p>

            <div className="flex gap-2 mb-3">
              <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
                <CheckCircle size={18} /> Send Dil → Escrow
              </button>
              <button 
                onClick={() => setShowOffer(false)}
                className="flex-1 border py-3 rounded-lg"
              >
                Cancel
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-1">
              <Wallet size={14} /> Fiat now. Crypto (BTC/ETH) Q1 2026.
            </p>
          </div>
        </div>
      )}

      {/* ENTERPRISE MODAL */}
      {showEnterprise && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full text-center">
            <Building2 size={48} className="mx-auto mb-4 text-blue-600" />
            <h3 className="text-xl font-bold mb-3">Enterprise Dashboard</h3>
            <p className="text-sm text-gray-600 mb-4">Tail-spend procurement. Analytics. API.</p>
            <p className="text-xs text-gray-500 mb-4">Launching Q2 2026</p>
            <button 
              onClick={() => setShowEnterprise(false)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-gray-100 py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">
          <p>© 2025 GetUDil.com — Daniel Melendez (@DEMBar) | Costa Rica</p>
          <p className="mt-1">CR Pilot. Austin Q2. 1% buyer fee. Tiers: $0 Starter / $29 Pro / $99 Elite.</p>
          <p className="mt-1">180 lines. 3 vendors. 100% trust.</p>
        </div>
      </footer>
    </>
  );
}