import React from 'react';
import { useNavigate } from 'react-router-dom';

const IndustryCard = ({ industry }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/IndustriesPage/industriesDetails/${industry.id}`)}
      className="group flex flex-col bg-white/5 backdrop-blur-lg rounded-2xl 
                 border border-white/10 p-6 text-white shadow-lg
                 hover:bg-white/15 hover:border-blue-400/30 hover:shadow-xl 
                 hover:scale-102 transition-all duration-300 ease-out cursor-pointer"
    >
      <img
        src={industry.image}
        alt={industry.title}
        className="w-full h-48 rounded-xl object-cover mb-4 group-hover:ring-4 
                   group-hover:ring-blue-400/30 transition-all duration-300"
      />
      <h3 className="text-xl font-semibold mb-2">{industry.title}</h3>
      <p className="text-secondary">{industry.overview}</p>
    </div>
  );
};

export default IndustryCard;