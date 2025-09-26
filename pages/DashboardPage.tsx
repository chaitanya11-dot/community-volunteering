import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole, Opportunity, User } from '../types';
import * as api from '../services/mockApi';
import Spinner from '../components/Spinner';
import { Link, useSearchParams } from 'react-router-dom';

// Volunteer Dashboard Component
const VolunteerDashboard: React.FC<{ user: User }> = ({ user }) => {
    const [myOpportunities, setMyOpportunities] = useState<Opportunity[]>([]);
    const [loading, setLoading] = useState(true);
    const { refetchUser, user: currentUser } = useAuth();

    const loadAppliedOpportunities = useCallback(async () => {
        setLoading(true);
        try {
            const data = await api.fetchOpportunitiesForVolunteer(user.id);
            setMyOpportunities(data.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
        } catch (error) {
            console.error("Failed to fetch applied opportunities", error);
        } finally {
            setLoading(false);
        }
    }, [user.id]);

    useEffect(() => {
        loadAppliedOpportunities();
    }, [loadAppliedOpportunities]);

    const handleComplete = async (oppId: string) => {
        try {
            await api.completeOpportunity(oppId, user.id);
            await loadAppliedOpportunities();
            await refetchUser();
        } catch (error) {
            console.error("Failed to mark opportunity as complete", error);
        }
    };
    
    if (loading) return <Spinner />;

    return (
        <div>
             <div className="bg-primary-light/10 p-4 rounded-lg mb-6 flex items-center justify-between">
                <div className="flex items-center">
                    <ion-icon name="star" className="text-2xl text-secondary mr-3"></ion-icon>
                    <h3 className="text-xl font-semibold text-gray-800">My Total Points</h3>
                </div>
                <p className="text-3xl font-bold text-primary">{currentUser?.points || 0}</p>
            </div>

            <h2 className="text-2xl font-semibold text-gray-800 mb-6">My Applied Opportunities</h2>
            {myOpportunities.length > 0 ? (
                <div className="space-y-4">
                    {myOpportunities.map(op => {
                         const application = op.applicants.find(a => a.volunteerId === user.id);
                         const isCompleted = application?.status === 'completed';
                         return (
                             <div key={op.id} className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row justify-between sm:items-center space-y-4 sm:space-y-0">
                               <div>
                                 <h3 className="text-lg font-bold text-primary">{op.title}</h3>
                                 <p className="text-gray-600">{op.organizationName}</p>
                                 <p className="text-sm text-gray-500">{new Date(op.date).toLocaleDateString()} at {op.location}</p>
                               </div>
                               <div className="flex items-center space-x-4 self-end sm:self-center">
                                   <Link to={`/opportunities/${op.id}`} className="text-sm text-primary hover:underline">
                                     View
                                   </Link>
                                   {isCompleted ? (
                                     <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                                       Completed
                                     </span>
                                   ) : (
                                     <button 
                                       onClick={() => handleComplete(op.id)}
                                       className="bg-secondary text-white font-bold py-2 px-4 rounded hover:bg-orange-600 transition-colors duration-300 text-sm"
                                     >
                                       Mark as Complete
                                     </button>
                                   )}
                               </div>
                             </div>
                         );
                    })}
                </div>
            ) : (
                <div className="text-center py-10 bg-gray-100 rounded-lg">
                    <p className="text-gray-600">You haven't applied to any opportunities yet.</p>
                    <Link to="/opportunities" className="mt-4 inline-block bg-secondary text-white font-bold py-2 px-4 rounded hover:bg-orange-600 transition-colors duration-300">
                        Find Opportunities
                    </Link>
                </div>
            )}
        </div>
    );
};

// A dedicated component for the Create Opportunity Form
const CreateOpportunityForm: React.FC<{ user: User; onCreated: () => void; onCancel: () => void }> = ({ user, onCreated, onCancel }) => {
    const [newOpp, setNewOpp] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        requiredSkills: '',
        category: '',
        points: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setNewOpp(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await api.createOpportunity({
                organizationId: user.id,
                title: newOpp.title,
                description: newOpp.description,
                date: newOpp.date,
                location: newOpp.location,
                category: newOpp.category,
                requiredSkills: newOpp.requiredSkills.split(',').map(s => s.trim()).filter(Boolean),
                points: parseInt(newOpp.points, 10) || 0,
            });
            onCreated();
        } catch (error) {
            console.error("Failed to create opportunity", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-gray-100 p-6 rounded-lg mb-8 shadow-inner">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Post a New Opportunity</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="title" placeholder="Opportunity Title" value={newOpp.title} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                <textarea name="description" placeholder="Detailed Description" value={newOpp.description} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" rows={4} required />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="date" name="date" value={newOpp.date} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                    <input type="text" name="location" placeholder="Location (e.g., City, State)" value={newOpp.location} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input type="text" name="category" placeholder="Category (e.g., Environment)" value={newOpp.category} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                    <input type="text" name="requiredSkills" placeholder="Required Skills (comma-separated)" value={newOpp.requiredSkills} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" />
                    <div>
                        <input type="number" name="points" placeholder="Points Awarded" value={newOpp.points} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md" required min="1" max="3"/>
                        <p className="text-xs text-gray-500 mt-1">Maximum 3 points.</p>
                    </div>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark disabled:bg-gray-400">
                        {isSubmitting ? 'Submitting...' : 'Submit Opportunity'}
                    </button>
                </div>
            </form>
        </div>
    );
};


// Organization Dashboard Component
const OrganizationDashboard: React.FC<{ user: User }> = ({ user }) => {
    const [myOpportunities, setMyOpportunities] = useState<Opportunity[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [isCreating, setIsCreating] = useState(searchParams.get('action') === 'create');
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingOpp, setEditingOpp] = useState<Partial<Opportunity> | null>(null);

    const loadOrgOpportunities = useCallback(async () => {
        try {
            const data = await api.fetchOpportunitiesByOrg(user.id);
            setMyOpportunities(data);
        } catch (error) {
            console.error("Failed to fetch organization opportunities", error);
        } finally {
            setLoading(false);
        }
    }, [user.id]);
    
    useEffect(() => {
        setLoading(true);
        loadOrgOpportunities();
    }, [loadOrgOpportunities]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingOpp || !editingOpp.id) return;
        
        await api.updateOpportunity(editingOpp.id, editingOpp);
        setShowEditModal(false);
        setEditingOpp(null);
        await loadOrgOpportunities();
    };
    
    const handleDelete = async (oppId: string) => {
        if(window.confirm('Are you sure you want to delete this opportunity?')){
            await api.deleteOpportunity(oppId);
            await loadOrgOpportunities();
        }
    }

    const openEditModal = (opp: Opportunity) => {
        setEditingOpp({...opp});
        setShowEditModal(true);
    };

    const handleCreationSuccess = () => {
        setIsCreating(false);
        setSearchParams({}); // Clear URL param
        loadOrgOpportunities();
    };

    const handleCancelCreation = () => {
        setIsCreating(false);
        setSearchParams({}); // Clear URL param
    };


    if (loading) return <Spinner />;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">Manage Opportunities</h2>
                <button onClick={() => setIsCreating(!isCreating)} className="bg-secondary text-white font-bold py-2 px-4 rounded hover:bg-orange-600 transition-all duration-300">
                    {isCreating ? 'Cancel' : 'Post New Opportunity'}
                </button>
            </div>

            {isCreating && <CreateOpportunityForm user={user} onCreated={handleCreationSuccess} onCancel={handleCancelCreation} />}

             {myOpportunities.length > 0 ? (
                <div className="space-y-4">
                    {myOpportunities.map(op => {
                        const completedCount = op.applicants.filter(a => a.status === 'completed').length;
                        return (
                             <div key={op.id} className="bg-white p-4 rounded-lg shadow">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold text-primary">{op.title}</h3>
                                        <p className="text-sm text-gray-500">{new Date(op.date).toLocaleDateString()} at {op.location}</p>
                                        <p className="text-sm text-gray-500 mt-1">{op.applicants.length} applicant(s) ({completedCount} completed)</p>
                                    </div>
                                    <div className="flex space-x-2">
                                         <button onClick={() => openEditModal(op)} className="text-blue-500 hover:text-blue-700 p-1"><ion-icon name="create-outline" size="small"></ion-icon></button>
                                         <button onClick={() => handleDelete(op.id)} className="text-red-500 hover:text-red-700 p-1"><ion-icon name="trash-outline" size="small"></ion-icon></button>
                                    </div>
                                </div>
                             </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-10 bg-gray-100 rounded-lg">
                    <p className="text-gray-600">You haven't posted any opportunities yet.</p>
                </div>
            )}
            
            {showEditModal && editingOpp && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg">
                         <h3 className="text-2xl font-bold mb-4">Edit Opportunity</h3>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <input type="text" placeholder="Title" value={editingOpp.title || ''} onChange={e => setEditingOpp({...editingOpp, title: e.target.value})} className="w-full p-2 border rounded" required />
                            <textarea placeholder="Description" value={editingOpp.description || ''} onChange={e => setEditingOpp({...editingOpp, description: e.target.value})} className="w-full p-2 border rounded" required />
                            <input type="date" value={editingOpp.date?.substring(0,10) || ''} onChange={e => setEditingOpp({...editingOpp, date: e.target.value})} className="w-full p-2 border rounded" required />
                            <input type="text" placeholder="Location" value={editingOpp.location || ''} onChange={e => setEditingOpp({...editingOpp, location: e.target.value})} className="w-full p-2 border rounded" required />
                            <input type="text" placeholder="Category" value={editingOpp.category || ''} onChange={e => setEditingOpp({...editingOpp, category: e.target.value})} className="w-full p-2 border rounded" required />
                            <input type="text" placeholder="Required Skills (comma separated)" value={editingOpp.requiredSkills?.join(', ') || ''} onChange={e => setEditingOpp({...editingOpp, requiredSkills: e.target.value.split(',').map(s => s.trim())})} className="w-full p-2 border rounded" />
                            <div>
                                <input type="number" placeholder="Points Awarded" value={editingOpp.points || ''} onChange={e => setEditingOpp({...editingOpp, points: parseInt(e.target.value) || 0})} className="w-full p-2 border rounded" required min="1" max="3"/>
                                <p className="text-xs text-gray-500 mt-1">Maximum 3 points.</p>
                            </div>
                             <div className="flex justify-end space-x-4 mt-6">
                                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// Main Dashboard Page
const DashboardPage: React.FC = () => {
    const { user } = useAuth();
    
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="mb-8 md:flex md:items-center md:justify-between">
                    <div className="flex-1 min-w-0">
                        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
                        <p className="text-gray-500 capitalize">{user?.role} Dashboard</p>
                    </div>
                    <div className="mt-4 flex md:mt-0 md:ml-4">
                         <Link to="/profile/edit" className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-secondary hover:bg-orange-600">
                            Edit Profile
                        </Link>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-md">
                    {user?.role === UserRole.VOLUNTEER && user && <VolunteerDashboard user={user}/>}
                    {user?.role === UserRole.ORGANIZATION && user && <OrganizationDashboard user={user} />}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;