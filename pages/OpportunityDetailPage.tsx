
import React, { useState, useEffect } from 'react';
// Fix: Import `Link` from `react-router-dom`.
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Opportunity, UserRole } from '../types';
import * as api from '../services/mockApi';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';

const OpportunityDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated, refetchUser } = useAuth();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadOpportunity = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await api.fetchOpportunityById(id);
        setOpportunity(data);
      } catch (error) {
        console.error("Failed to fetch opportunity details:", error);
      } finally {
        setLoading(false);
      }
    };
    loadOpportunity();
  }, [id]);

  const handleApply = async () => {
    if (!user || user.role !== UserRole.VOLUNTEER || !id) {
        setMessage('You must be logged in as a volunteer to apply.');
        return;
    }
    setIsApplying(true);
    setMessage('');
    try {
        await api.applyToOpportunity(id, user.id);
        setMessage('Successfully applied! You can see this event in your dashboard.');
        // Refresh opportunity data to show updated applicant list if needed
        const updatedData = await api.fetchOpportunityById(id);
        setOpportunity(updatedData);
        await refetchUser();
    } catch (error) {
        console.error('Failed to apply:', error);
        setMessage('There was an error applying. Please try again.');
    } finally {
        setIsApplying(false);
    }
  };
  
  const isAlreadyApplied = opportunity?.applicants.some(a => a.volunteerId === user?.id);

  if (loading) return <Spinner />;
  if (!opportunity) return <div className="text-center py-10">Opportunity not found.</div>;

  return (
    <div className="bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton />
        <div className="bg-gray-50 rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900">{opportunity.title}</h1>
          <p className="mt-2 text-lg text-primary font-semibold">{opportunity.organizationName}</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700">
            <div>
              <div className="flex items-center">
                <ion-icon name="calendar-outline" className="mr-3 text-2xl text-primary"></ion-icon>
                <p><span className="font-semibold">Date:</span> {new Date(opportunity.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
            <div>
              <div className="flex items-center">
                <ion-icon name="location-outline" className="mr-3 text-2xl text-primary"></ion-icon>
                <p><span className="font-semibold">Location:</span> {opportunity.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center text-secondary">
            <ion-icon name="star" className="mr-3 text-2xl"></ion-icon>
            <p className="font-semibold text-lg">{opportunity.points} points awarded on completion</p>
          </div>

          <div className="mt-8 border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-800">About this Opportunity</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">{opportunity.description}</p>
          </div>

          <div className="mt-8 border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-800">Required Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {opportunity.requiredSkills.map(skill => (
                <span key={skill} className="bg-primary-light/20 text-primary-dark text-sm font-medium px-3 py-1 rounded-full">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="mt-10 text-center">
            {isAuthenticated && user?.role === UserRole.VOLUNTEER && (
                <>
                    <button
                        onClick={handleApply}
                        disabled={isApplying || isAlreadyApplied}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-secondary hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {isApplying ? 'Applying...' : (isAlreadyApplied ? 'Applied' : 'Apply Now')}
                    </button>
                    {message && <p className={`mt-4 ${message.includes('Successfully') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>}
                </>
            )}
             {!isAuthenticated && (
                <p className="text-gray-600">Please <Link to="/auth" className="text-primary hover:underline">log in</Link> as a volunteer to apply.</p>
            )}
             {isAuthenticated && user?.role === UserRole.ORGANIZATION && (
                <p className="text-gray-600">As an organization, you cannot apply to opportunities.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityDetailPage;
