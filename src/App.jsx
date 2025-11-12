import { useState } from 'react';
import { Star, Shield, Package, Clock, CheckCircle, ArrowRight, X, Wallet, Building2, BarChart2, PieChart, BarChartHorizontal, AlertTriangle, CreditCard, Bitcoin, Gavel } from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [offer, setOffer] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);
  const [showVendorProfile, setShowVendorProfile] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [showEnterprise, setShowEnterprise] = useState(false);
  const [showDispute, setShowDispute] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showMembership, setShowMembership] = useState(false);
  const [radius, setRadius] = useState('3km');
  const [slideIndex, setSlideIndex] = useState(0);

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
      distance: 2.3,
      bio: "Family recipe since 2018. Fresh daily. Same-day delivery in San José.",
      joined: "Jun 2024",
      completed: 87,
      reviewsList: [
        { from: "juan@cr.com", rating: 5, text: "Best pizza in town! Arrived hot.", date: "Nov 8" },
        { from: "maria@temp.com", rating: 4, text: "Good, but extra cheese was light.", date: "Nov 5" }
      ],
      bundledServices: [{ name: "Extra Cheese", price: 3 }, { name: "Delivery", price: 5 }]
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
      distance: 4.8,
      bio: "Full-stack dev. React + Node. 5+ years. Insured work.",
      joined: "Mar 2025",
      completed: 41,
      reviewsList: [
        { from: "startup@cr.com", rating: 5, text: "Delivered early. Clean code.", date: "Oct 30" }
      ],
      bundledServices: []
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
      distance: 5.2,
      bio: "Official parts. 1-year warranty. 200+ repairs.",
      joined: "Jan 2025",
      completed: 203,
      reviewsList: [
        { from: "ana@cr.com", rating: 5, text: "Fixed in 30 mins!", date: "Nov 9" }
      ],
      bundledServices: [{ name: "Screen Protector", price: 10 }, { name: "Case", price: 15 }]
    },
    { 
      id: 4, 
      title: "MacBook + Setup Service", 
      seller: "tech@cr.com", 
      price: 1200, 
      badges: ['Verified', 'Insured'], 
      rating: 4.8, 
      reviews: 18,
      location: "San José, CR",
      distance: 1.7,
      bio: "New MacBook with professional setup and software installation.",
      joined: "Feb 2025",
      completed: 56,
      reviewsList: [
        { from: "office@cr.com", rating: 5, text: "Setup was seamless!", date: "Nov 10" }
      ],
      bundledServices: [{ name: "Software Installation", price: 50 }, { name: "Data Transfer", price: 100 }]
    },
    { 
      id: 5, 
      title: "Plumbing Service", 
      seller: "plumber@cr.com", 
      price: 50, 
      badges: ['Verified', 'Local'], 
      rating: 4.6, 
      reviews: 45,
      location: "Heredia, CR",
      distance: 3.9,
      bio: "Emergency plumbing repairs. 24/7 availability in Heredia.",
      joined: "Apr 2024",
      completed: 150,
      reviewsList: [
        { from: "home@cr.com", rating: 4, text: "Fixed leak quickly.", date: "Nov 7" }
      ],
      bundledServices: [{ name: "Materials", price: 20 }]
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

  const slides = [
    { title: "Search Locally. Source Globally. Fulfill Seamlessly.", text: "Your hybrid commerce hub." },
    { title: "Blockchain Escrow & Arbitration", text: "Secure every deal." },
    { title: "Start as Buyer or Vendor", text: "Convenience for all." }
  ];

  return (
    <>
      {/* WELCOME SCREEN CAROUSEL */}
      <section className="relative py-12 bg-white">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">{slides[slideIndex].title}</h2>
          <p className="text-lg text-gray-700 mb-6">{slides[slideIndex].text}</p>
          <div className="flex justify-center gap-4 mb-6">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Start as Buyer</button>
            <button className="bg-green-600 text-white px-4 py-2 rounded">Start as Vendor</button>
          </div>
          <div className="flex justify-center gap-2">
            {slides.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i === slideIndex ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
            ))}
          </div>
        </div>
        <button onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)} className="absolute top-1/2 right-4 transform -translate-y-1/2 text-blue-600">
          <ArrowRight size={24} />
        </button>
        <button onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)} className="absolute top-1/2 left-4 transform -translate-y-1/2 text-blue-600">
          <ArrowRight size={24} className="rotate-180" />
        </button>
      </section>

      {/* HEADER */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black">getudil.com</h1>
            <p className="text-sm opacity-90">Search Locally. Source Globally. Fulfill Seamlessly.</p>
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
          <p className="text-sm text-gray-600 mb-4">San José, CR • 3km radius. Local first.</p>
          <div className="flex justify-center mb-6">
            <select 
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              className="border p-2 rounded bg-white"
            >
              <option>3km</option>
              <option>5km</option>
              <option>10km</option>
              <option>25km</option>
              <option>50km</option>
            </select>
            <button className="ml-2 bg-blue-100 text-blue-700 px-3 py-2 rounded flex items-center gap-1">
              <Clock size={16} /> Show only local stock
            </button>
          </div>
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
            <p className="text-xs text-gray-500 mb-1">{item.location} • {item.distance} km away</p>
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
            <p className="text-xs text-gray-500 mb-2">Fee: 1% (${(offer * 0.01).toFixed(2) || '0.00'} on ${offer || '0'} dil)</p>

            <div className="flex gap-2 mb-3">
              <button 
                onClick={() => setPaymentMethod('card')}
                className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${paymentMethod === 'card' ? 'bg-blue-600 text-white' : 'border'}`}
              >
                <CreditCard size={18} /> Card
              </button>
              <button 
                onClick={() => setPaymentMethod('crypto')}
                className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${paymentMethod === 'crypto' ? 'bg-blue-600 text-white' : 'border'}`}
              >
                <Bitcoin size={18} /> Crypto
              </button>
            </div>

            {paymentMethod === 'crypto' && (
              <p className="text-xs text-gray-500 mb-3">Mock Wallet Connect: BTC/ETH/USDC. Q1 2026.</p>
            )}

            <div className="flex gap-2 mb-3">
              <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
                <CheckCircle size={18} /> Send Dil → Escrow
              </button>
              <button 
                onClick={() => setShowDispute(true)}
                className="flex-1 border py-3 rounded-lg flex items-center justify-center gap-2 text-red-600"
              >
                <Gavel size={18} /> Dispute
              </button>
            </div>
            <button 
              onClick={() => setShowOffer(false)}
              className="w-full border py-3 rounded-lg"
            >
              Cancel
            </button>

            <p className="text-xs text-gray-500 text-center mt-3 flex items-center justify-center gap-1">
              <Wallet size={14} /> Fiat now. Crypto (BTC/ETH) Q1 2026.
            </p>
          </div>
        </div>
      )}

      {/* DISPUTE MODAL */}
      {showDispute && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full text-center">
            <AlertTriangle size={48} className="mx-auto mb-4 text-red-600" />
            <h3 className="text-xl font-bold mb-3">File Dispute</h3>
            <select 
              value={disputeReason}
              onChange={(e) => setDisputeReason(e.target.value)}
              className="w-full p-3 border rounded-lg mb-4"
            >
              <option value="">Select reason...</option>
              <option>Item not received</option>
              <option>Damaged item</option>
              <option>Not as described</option>
              <option>Other</option>
            </select>
            <p className="text-sm text-gray-600 mb-4">Mock arbitrator assigned. Resolution in 7-14 days.</p>
            <p className="text-xs text-gray-500 mb-4">Satisfaction rating post-arbitration: 85%.</p>
            <button 
              onClick={() => setShowDispute(false)}
              className="bg-red-600 text-white px-6 py-2 rounded-lg"
            >
              Submit Dispute
            </button>
          </div>
        </div>
      )}

      {/* MEMBERSHIP MODAL */}
      {showMembership && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Vendor Membership Tiers</h3>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  <th className="border p-2">Tier</th>
                  <th className="border p-2">Price</th>
                  <th className="border p-2">Features</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">Starter</td>
                  <td className="border p-2">$0</td>
                  <td className="border p-2">Basic verification, listing tools</td>
                </tr>
                <tr>
                  <td className="border p-2">Pro</td>
                  <td className="border p-2">$29/mo</td>
                  <td className="border p-2">Inventory dashboard, scheduling, analytics</td>
                </tr>
                <tr>
                  <td className="border p-2">Elite</td>
                  <td className="border p-2">$99/mo</td>
                  <td className="border p-2">Predictive demand, global sourcing, crypto tools</td>
                </tr>
              </tbody>
            </table>
            <button 
              onClick={() => setShowMembership(false)}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ENTERPRISE MODAL */}
      {showEnterprise && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Enterprise Dashboard</h3>
            <p className="text-sm text-gray-600 mb-4">Tail-spend procurement. Analytics. API.</p>
            <p className="text-xs text-gray-500 mb-4">Launching Q2 2026</p>
            <div className="mb-4">
              <h4 className="font-bold text-sm mb-2">Mock Analytics</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 p-3 rounded flex items-center gap-2">
                  <BarChart2 size={20} /> Daily Views
                  <div className="bg-blue-200 w-16 h-4 rounded" /> 
                </div>
                <div className="bg-gray-50 p-3 rounded flex items-center gap-2">
                  <PieChart size={20} /> Traffic Sources
                  <div className="bg-blue-200 w-16 h-4 rounded" /> 
                </div>
                <div className="bg-gray-50 p-3 rounded flex items-center gap-2">
                  <BarChartHorizontal size={20} /> Category Performance
                  <div className="bg-blue-200 w-16 h-4 rounded" /> 
                </div>
                <div className="bg-gray-50 p-3 rounded flex items-center gap-2">
                  <ArrowRight size={20} /> Conversion Funnel
                  <div className="bg-blue-200 w-16 h-4 rounded" /> 
                </div>
              </div>
            </div>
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
          <p className="mt-1">260 lines. 3 vendors. 100% trust.</p>
        </div>
      </footer>
    </>
  );
}