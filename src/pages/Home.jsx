import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentLocation: '',
    destination: '',
    days: '',
    persons: '',
    budget: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    // Pass the form data to the next page via 'state'
    navigate('/packages', { state: formData });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-400 p-6">
      <div className="bg-white/20 backdrop-blur-md p-10 rounded-[40px] shadow-2xl w-full max-w-4xl border border-white/30">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              required
              value={formData.currentLocation}
              className="p-5 rounded-2xl bg-gray-600 text-white placeholder-gray-300 outline-none focus:ring-2 ring-gray-400 transition"
              placeholder="Current Location"
              onChange={(e) => setFormData({...formData, currentLocation: e.target.value})}
            />
            <input 
              required
              value={formData.destination}
              className="p-5 rounded-2xl bg-gray-600 text-white placeholder-gray-300 outline-none focus:ring-2 ring-gray-400 transition"
              placeholder="Destination"
              onChange={(e) => setFormData({...formData, destination: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <input type="number" value={formData.days} placeholder="Days" className="p-5 rounded-2xl bg-gray-600 text-white outline-none" onChange={(e) => setFormData({...formData, days: e.target.value})} />
            <input type="number" value={formData.persons} placeholder="Persons" className="p-5 rounded-2xl bg-gray-600 text-white outline-none" onChange={(e) => setFormData({...formData, persons: e.target.value})} />
            <input type="text" value={formData.budget} placeholder="Budget" className="p-5 rounded-2xl bg-gray-600 text-white outline-none" onChange={(e) => setFormData({...formData, budget: e.target.value})} />
          </div>

          <button type="submit" className="w-full mt-4 p-6 bg-gray-500 hover:bg-gray-700 text-white text-4xl font-bold italic rounded-[30px] transition-all shadow-lg transform hover:scale-[1.02]">
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;
