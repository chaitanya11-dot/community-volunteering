
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Opportunity } from '../types';
import * as api from '../services/mockApi';
import Spinner from '../components/Spinner';

const OpportunityCard: React.FC<{ opportunity: Opportunity }> = ({ opportunity }) => (
  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
    <div className="p-6 flex-grow">
      <p className="text-sm text-gray-500">{opportunity.organizationName}</p>
      <h3 className="text-xl font-semibold text-gray-800 mt-2">{opportunity.title}</h3>
      <div className="mt-4 flex items-center text-gray-600">
        {/* Fix: Replaced 'class' attribute with 'className' for React compatibility. */}
        <ion-icon name="location-outline" className="mr-2"></ion-icon>
        <span>{opportunity.location}</span>
      </div>
      <div className="mt-2 flex items-center text-gray-600">
        {/* Fix: Replaced 'class' attribute with 'className' for React compatibility. */}
        <ion-icon name="calendar-outline" className="mr-2"></ion-icon>
        <span>{new Date(opportunity.date).toLocaleDateString()}</span>
      </div>
      <div className="mt-4 flex items-center text-secondary font-semibold">
        <ion-icon name="star" className="mr-2"></ion-icon>
        <span>{opportunity.points} Points</span>
      </div>
       <div className="mt-4">
          <span className="inline-block bg-primary-light/20 text-primary-dark text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{opportunity.category}</span>
        </div>
    </div>
    <div className="bg-gray-50 p-4">
      <Link to={`/opportunities/${opportunity.id}`} className="w-full text-center block bg-primary text-white font-bold py-2 px-4 rounded hover:bg-primary-dark transition-colors duration-300">
        View Details
      </Link>
    </div>
  </div>
);

const OpportunitiesPage: React.FC = () => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    const loadOpportunities = async () => {
      setLoading(true);
      try {
        const data = await api.fetchOpportunities();
        setOpportunities(data);
      } catch (error) {
        console.error("Failed to fetch opportunities:", error);
      } finally {
        setLoading(false);
      }
    };
    loadOpportunities();
  }, []);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter(op => {
      const matchesSearch = op.title.toLowerCase().includes(searchTerm.toLowerCase()) || op.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === '' || op.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesCategory = categoryFilter === '' || op.category === categoryFilter;
      return matchesSearch && matchesLocation && matchesCategory;
    });
  }, [opportunities, searchTerm, locationFilter, categoryFilter]);

  const categories = useMemo(() => [...new Set(opportunities.map(op => op.category))], [opportunities]);

  if (loading) return <Spinner />;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900">Volunteering Opportunities</h1>
          <p className="mt-4 text-lg text-gray-600">Find where you can make an impact.</p>
        </div>
        
        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <input
            type="text"
            placeholder="Search by keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
          />
          <input
            type="text"
            placeholder="Filter by location..."
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* Opportunities Grid */}
        {filteredOpportunities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredOpportunities.map(op => (
                    <OpportunityCard key={op.id} opportunity={op} />
                ))}
            </div>
        ) : (
            <div className="text-center py-10">
                <p className="text-xl text-gray-500">No opportunities match your criteria.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default OpportunitiesPage;