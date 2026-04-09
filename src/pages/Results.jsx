import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { travelCategories } from '../images/data';

const Results = () => {
  const { state } = useLocation();
  
  // 1. Setup the initial state
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('famousPlaces');
  const [trip, setTrip] = useState(state || { 
    currentLocation: '', 
    destination: '', 
    days: 1, 
    persons: 1, 
    budget: '1000', 
    distance: '...' 
  });

  // 2. Automatic Distance Calculation (Runs once on load or if location changes)
  useEffect(() => {
    if (trip.currentLocation && trip.destination) {
      const timer = setTimeout(() => {
        const dist = (trip.currentLocation.length + trip.destination.length) * 35 + 120;
        setTrip(prev => ({ ...prev, distance: `${dist} km` }));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [trip.currentLocation, trip.destination]);

  const tabs = [
    { label: 'Famous Places', key: 'famousPlaces' },
    { label: 'Hidden Places', key: 'hiddenPlaces' },
    { label: 'Culture', key: 'culture' },
    { label: 'Famous Food', key: 'famousFood' },
    {label: 'Hotels', key: 'hotels' }
  ];

  return (
    <div className="min-h-screen bg-gray-200 p-3 font-sans">
      
      {/* HEADER INFO BAR */}
      <div className="bg-gray-400 p-3 rounded-3xl flex justify-between items-center mb-3 shadow-xl border border-gray-200">
        <div className="flex flex-wrap gap-10 text-xl font-bold text-gray-800 italic items-center">
          
          {/* Distance is permanent and not editable here */}
          <p>Distance: <span className="text-blue-900">{trip.distance}</span></p>

          {isEditing ? (
            /* --- EDIT MODE: Only Days, Persons, and Budget --- */
            <div className="flex gap-6 items-center bg-gray-300 p-2 rounded-xl border border-gray-500">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-600 ml-1">Persons</span>
                <input 
                  className="w-20 p-2 rounded-lg bg-white border outline-none text-center" 
                  type="number" 
                  value={trip.persons} 
                  onChange={(e) => setTrip({...trip, persons: e.target.value})} 
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-600 ml-1">Days</span>
                <input 
                  className="w-20 p-2 rounded-lg bg-white border outline-none text-center" 
                  type="number" 
                  value={trip.days} 
                  onChange={(e) => setTrip({...trip, days: e.target.value})} 
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-600 ml-1">Budget</span>
                <input 
                  className="w-28 p-2 rounded-lg bg-white border outline-none text-center" 
                  type="text" 
                  value={trip.budget} 
                  onChange={(e) => setTrip({...trip, budget: e.target.value})} 
                />
              </div>
            </div>
          ) : (
            /* --- VIEW MODE --- */
            <div className="flex gap-10">
              <p>Persons: <span className="font-normal">{trip.persons}</span></p>
              <p>Days: <span className="font-normal">{trip.days}</span></p>
              <p>Budget: <span className="font-normal">{trip.budget}</span></p>
              <p>Destination : <span className="font-normal">{trip.destination}</span></p>
            </div>
          )}
        </div>

        {/* --- THE EDIT BUTTON --- */}
        <button 
          onClick={() => setIsEditing(!isEditing)} 
          className={`h-14 w-14 rounded-full flex items-center justify-center transition-all shadow-lg border-2 ${
            isEditing 
            ? 'bg-green-500 border-green-700 text-white animate-bounce' 
            : 'bg-black border-gray-700 text-white hover:scale-110'
          }`}
        >
          {isEditing ? '✓' : '✎'}
        </button>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="bg-gray-100 p-8 rounded-[50px] min-h-[70vh] shadow-inner ">
        <div className="flex justify-between items-center mb-10">
          <div className="flex gap-4">
            {tabs.map((tab) => (
              <button 
                key={tab.key} 
                onClick={() => setActiveTab(tab.key)} 
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  activeTab === tab.key ? 'bg-gray-800 text-white shadow-md' : 'bg-gray-400 text-gray-200 hover:bg-gray-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button className="bg-gray-700 text-white px-12 py-3 rounded-full font-bold hover:bg-black shadow-lg">
            Get Started
          </button>
        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {travelCategories[activeTab].map((item) => (
            <div key={item.id} className="group relative bg-gray-600 h-80 rounded-[40px] overflow-hidden shadow-2xl transition-all hover:-translate-y-2 border border-gray-500">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" />
              <div className="absolute bottom-0 w-full p-6  from-black/90 to-transparent">
                <h3 className="text-white text-xl font-bold italic tracking-wide">{item.title}</h3>
                <div className="w-0 h-1 bg-white mt-2 group-hover:w-20 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Results;