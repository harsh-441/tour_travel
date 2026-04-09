import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Heart, Star, Share2, Info, CheckCircle2, Pencil, Check, X, PackagePlus } from 'lucide-react';

// --- MAIN PAGE COMPONENT ---
const PackagesPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchData = location.state || {};
  const [activePrice, setActivePrice] = useState(null);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [tripDetails, setTripDetails] = useState({
    days: searchData.days || '',
    persons: searchData.persons || '',
    budget: searchData.budget || '',
  });
  const [draftTripDetails, setDraftTripDetails] = useState({
    days: searchData.days || '',
    persons: searchData.persons || '',
    budget: searchData.budget || '',
  });

  const startEditingDetails = () => {
    setDraftTripDetails(tripDetails);
    setIsEditingDetails(true);
  };

  const cancelEditingDetails = () => {
    setDraftTripDetails(tripDetails);
    setIsEditingDetails(false);
  };

  const saveEditingDetails = () => {
    setTripDetails(draftTripDetails);
    setIsEditingDetails(false);
  };

  const priceFilters = [
    { label: 'Less than 20,000', min: 0, max: 20000 },
    { label: '20,000-30,000', min: 20000, max: 30000 },
    { label: '30,000-40,000', min: 30000, max: 40000 },
    { label: '40,000 or above', min: 40000, max: Infinity },
  ];

  const tours = useMemo(() => {
    const titles = [
      'Rishikesh',
      'Mussoorie',
      'Auli',
      'Nainital',
      'Kedarnath',
      'Jim Corbett',
      'Historic Fort Tour',
      'City Lights Mini Break',
    ];
    const images = [
      'https://i.pinimg.com/736x/95/16/05/9516059d0b57c5210fe69165830075ec.jpg?auto=format&fit=crop&q=80&w=1000',
      'https://i.pinimg.com/736x/43/8c/e3/438ce3f1f77eb4d59ca92107370d71c0.jpg?auto=format&fit=crop&q=80&w=1000',
      'https://i.pinimg.com/736x/5b/2f/55/5b2f557e19db3e89bd4fbdb3d7ffac4d.jpg?auto=format&fit=crop&q=80&w=1000',
      'https://i.pinimg.com/736x/ee/dc/dc/eedcdc15c36567f254a2fb7aad017d9a.jpg?auto=format&fit=crop&q=80&w=1000',
      'https://i.pinimg.com/736x/7e/3e/c5/7e3ec59f77d38c2b5989a16bcbc98155.jpg?auto=format&fit=crop&q=80&w=1000',
      'https://i.pinimg.com/736x/27/42/ff/2742ffb60ca96757c416c9494710b17f.jpg?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1000',
    ];
    const highlightsPool = [
      ['Trayambakeshwar Temple', 'Bharat Mandir', 'Bhootnath Temple','Virbhadra Temple','Neer Garh Temple'],
      ['Jwala Devi Temple', 'Surkanda Devi Temple', 'Bhadraj Temple','Nag Devta Temple','Kellogg Memorial Church'],
      ['Auli Artificial Lake', 'Nanda Devi Temple', 'Hanuman Temple','Trishul Peak Viewpoint Shrine'],
      ['Naina Devi Temple', 'Hanuman Garhi', 'Kainchi Dham','Pashan Devi Temple','Garjia Devi Temple'],
      ['Kedarnath Temple', 'Bhairav Nath Temple', 'Shankaracharya Samadhi','Retas Kund','Chorabari Tal (Gandhi Sarovar)'],   
      ['Garjia Devi Temple', 'Sitabani Temple', 'Corbett Museum (Kaladhungi)','Dhangarhi Gate Shrine','Marchula Ancient Shrines'],
      ['Junagadh', 'Uparkot Fort', 'Mahabat Maqbara'],
      ['Kankaria Lake', 'Riverfront', 'Sidi Saiyyed Mosque'],
    ];

    return titles.map((title, index) => {
      const price = Math.round((Math.random() * 50000 + 10000) / 100) * 100;
      const emi = Math.round(price / 10 / 100) * 100;
      const reviews = Math.floor(Math.random() * 120) + 10;
      const durationDays = Math.floor(Math.random() * 5) + 3;
      const locations = Math.floor(Math.random() * 3) + 2;
      const category = index % 2 === 0 ? 'Group Tour' : 'Short Trip';

      return {
        id: index + 1,
        title,
        price,
        formattedPrice: price.toLocaleString('en-IN'),
        emi,
        formattedEmi: emi.toLocaleString('en-IN'),
        reviews,
        duration: `${durationDays} Days / ${durationDays - 1} Nights`,
        locations: `${locations} Cities, ${Math.floor(Math.random() * 2) + 1} Dates`,
        image: images[index % images.length],
        badges: [category, 'All Inclusive'],
        highlights: highlightsPool[index % highlightsPool.length],
      };
    });
  }, []);

  const filteredTours = useMemo(() => {
    if (!activePrice) return tours;

    const filter = priceFilters.find((item) => item.label === activePrice);
    if (!filter) return tours;

    return tours.filter((tour) => tour.price >= filter.min && tour.price < filter.max);
  }, [activePrice, tours]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 font-sans selection:bg-yellow-200">
      <nav className="max-w-7xl mx-auto mb-6 gap-10 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-10 md:gap-12">
            <button onClick={() => navigate('/')} className="text-sm md:text-base font-semibold text-gray-700 hover:text-blue-700 transition">
              Home
            </button>
            
            <button className="text-sm md:text-base font-semibold text-blue-700">
              Packages
            </button>
            <button onClick={() => navigate('/results')} className="text-sm md:text-base font-semibold text-gray-700 hover:text-blue-700 transition">
              Results
            </button>
          </div>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xs md:text-sm font-bold px-4 py-2 rounded-xl transition shadow-sm"
          >
            <PackagePlus size={16} />
            Custom Package
          </button>
        </div>
      </nav>

      <h1 className="text-4xl font-bold text-center mb-6 text-gray-800 tracking-tight">Packages</h1>
      {searchData.destination || searchData.currentLocation ? (
        <div className="max-w-[85%] mx-auto bg-blue-50 border border-blue-200  rounded-3xl p-6 mb-3 text-blue shadow-sm">
          <div className="flex items-center justify-between gap-10">
            <p className="font-medium text-3xl pb-2">
              Showing tours for <span className="font-bold">{searchData.currentLocation || 'Anywhere'}</span> {'->'}{' '}
              <span className="font-bold">{searchData.destination || 'Any destination'}</span>
            </p>
            {!isEditingDetails ? (
              <button
                onClick={startEditingDetails}
                className="inline-flex items-center gap-5 text-xs font-bold text-blue-700 hover:text-blue-900 transition"
              >
                <Pencil size={20} />
                Edit
              </button>
            ) : (
              <div className="flex items-center gap-10">
                <button
                  onClick={saveEditingDetails}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 hover:text-green-900 transition"
                >
                  <Check size={14} />
                  Save
                </button>
                <button
                  onClick={cancelEditingDetails}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:text-red-900 transition"
                >
                  <X size={14} />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {!isEditingDetails ? (
            <div className="mt-2  text-l   text-gray-700">
              {tripDetails.days && `${tripDetails.days} day(s)`}<br></br> {tripDetails.persons && ` ${tripDetails.persons} persons`}{' '}<br></br>
              {tripDetails.budget && `Budget Rs.${tripDetails.budget}`}
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-10">
              <label className="text-xs text-blue-800 font-semibold">
                Days
                <input
                  type="number"
                  value={draftTripDetails.days}
                  onChange={(e) => setDraftTripDetails((prev) => ({ ...prev, days: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-blue-300 px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </label>
              <label className="text-xs text-blue-800 font-semibold">
                Persons
                <input
                  type="number"
                  value={draftTripDetails.persons}
                  onChange={(e) => setDraftTripDetails((prev) => ({ ...prev, persons: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-blue-300 px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </label>
              <label className="text-xs text-blue-800 font-semibold">
                Budget
                <input
                  type="text"
                  value={draftTripDetails.budget}
                  onChange={(e) => setDraftTripDetails((prev) => ({ ...prev, budget: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-blue-300 px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </label>
            </div>
          )}
        </div>
      ) : null}

      <div className="max-w-7xl mx-10 flex flex-col lg:flex-row gap-8">

        {/* --- LEFT SECTION: STICKY SIDEBAR --- */}
        <aside className="w-full lg:w-80 shrink-0">
          <div className="sticky top-10 bg-gray-200 rounded-3xl overflow-hidden shadow-lg border border-gray-300 transition-all hover:shadow-xl">
            <div className="bg-gray-300 p-5 flex justify-between items-center border-b border-gray-400">
              <span className="font-bold text-gray-700 uppercase text-sm tracking-wider">Filter Your Tour</span>
              <button onClick={() => setActivePrice(null)} className="text-xs font-bold text-blue-600 hover:text-blue-800 transition">RESET</button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase">Price Range</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Less than 20,000', '20,000-30,000', '30,000-40,000', '40,000 or above'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setActivePrice(range)}
                      className={`p-2 text-[10px] font-bold rounded-xl border transition-all duration-300 shadow-sm leading-tight
                        ${activePrice === range ? 'bg-gray-800 text-white border-gray-800 scale-105' : 'bg-white text-gray-600 border-gray-300 hover:border-gray-500'}`}
                    >
                      Rs.{range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Decorative filter placeholder */}
              <div className="h-60 bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 animate-pulse"></div>
                <span className="italic text-gray-400 text-xs font-medium">More filters loading...</span>
              </div>
            </div>
          </div>
        </aside>

        {/* --- RIGHT SECTION: TOUR LIST --- */}
        <main className="flex-1 space-y-8">
          {filteredTours.length > 0 ? (
            filteredTours.map((tour, index) => (
              <div
                key={tour.id}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-500 flex flex-col md:flex-row group animate-in fade-in slide-in-from-bottom-8 w-6xl mx-auto"
                style={{ animationDelay: `${index * 150}ms` }}
              >

                {/* Image with Zoom Hover */}
                <div className="md:w-1/3 relative overflow-hidden h-40 md:h-auto">
                  <img
                    src={tour.image}
                    alt="Tour"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 transition-all shadow-lg active:scale-90">
                    <Heart size={18} className="fill-current" />
                  </button>
                </div>

                {/* Content Details */}
                <div className="md:w-5/12 p-6 flex flex-col border-r border-gray-100">
                  <div className="flex gap-2 mb-3">
                    {tour.badges.map((badge, badgeIndex) => (
                      <span key={badgeIndex} className="bg-orange-100 text-orange-600 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest">{badge}</span>
                    ))}
                  </div>

                  <h2 className="text-xl font-bold text-gray-800 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
                    {tour.title}
                  </h2>

                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} className="fill-orange-400 text-orange-400" />)}
                    <span className="text-xs font-bold text-gray-400 ml-3">{tour.reviews} Reviews</span>
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 bg-gray-100/80 w-fit px-4 py-2 rounded-2xl border border-gray-200">
                    <Share2 size={16} className="text-blue-500" /> All Inclusive <Info size={16} className="text-blue-400" />
                  </div>

                  <div className="mt-auto pt-6 flex items-center gap-6 border-t border-gray-100">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 font-black uppercase">Duration</span>
                      <span className="text-sm font-bold text-gray-800">{tour.duration}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 font-black uppercase">Locations</span>
                      <span className="text-sm font-bold text-blue-600 underline cursor-pointer">{tour.locations} &gt;</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-green-600">
                    <CheckCircle2 size={16} />
                    <span className="font-black text-[10px] uppercase tracking-tighter">Tour Highlights</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {tour.highlights.map((place) => (
                      <span
                        key={place}
                        className="text-[10px] font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-1 rounded-full"
                      >
                        {place}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pricing & Actions */}
                <div className="md:w-1/4 p-6 bg-blue-50/20 flex flex-col justify-center items-center text-center">
                  <span className="text-[10px] text-gray-400 font-black uppercase mb-1">Starts from</span>
                  <div className="flex items-start gap-1">
                    <span className="text-lg font-bold text-gray-800 mt-1">Rs.</span>
                    <span className="text-3xl font-black text-gray-900 tracking-tighter">{tour.formattedPrice}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1 font-medium leading-tight">per person on twin sharing<br />EMI from <span className="text-blue-700 font-bold">Rs.{tour.formattedEmi} /mo</span></p>

                  <div className="w-full mt-6 space-y-2.5">
                    <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-2xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 text-sm">
                      Book Online
                    </button>
                    <button className="w-full bg-white border-2 border-gray-200 hover:border-gray-800 hover:bg-gray-800 hover:text-white text-gray-700 font-bold py-2.5 rounded-2xl transition-all text-xs">
                      View Tour Details
                    </button>
                  </div>

                  <div className="flex justify-between w-full mt-6 pt-5 border-t border-blue-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <button className="hover:text-blue-600 transition">Compare</button>
                    <button className="hover:text-blue-600 transition">Enquire Now</button>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="w-full bg-white border border-gray-200 rounded-3xl p-10 text-center text-gray-600 shadow-sm">
              No packages match that price range. Try another filter or reset to see all tours.
            </div>
          )}
        </main>

      </div>
    </div>
  );
};

export default PackagesPage;
