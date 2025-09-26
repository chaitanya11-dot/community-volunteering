
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, UserRole } from '../types';
import * as api from '../services/mockApi';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';

const VolunteerProfile: React.FC<{ profile: User }> = ({ profile }) => (
    <>
        <h2 className="text-2xl font-semibold text-gray-800">Volunteer Profile</h2>
        <div className="mt-6 border-t border-gray-200">
            <dl className="divide-y divide-gray-200">
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Full name</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.name}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Email address</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.email}</dd>
                </div>
                 <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:items-center">
                    <dt className="text-sm font-medium text-gray-500 flex items-center">
                        <ion-icon name="star" className="text-secondary mr-2 text-lg"></ion-icon>
                        Accumulated Points
                    </dt>
                    <dd className="mt-1 text-2xl font-bold text-primary sm:mt-0 sm:col-span-2">{profile.points || 0}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Skills</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.skills?.join(', ') || 'Not specified'}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Interests</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.interests?.join(', ') || 'Not specified'}</dd>
                </div>
                 <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Availability</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.availability || 'Not specified'}</dd>
                </div>
            </dl>
        </div>
    </>
);

const OrganizationProfile: React.FC<{ profile: User }> = ({ profile }) => (
     <>
        <h2 className="text-2xl font-semibold text-gray-800">Organization Profile</h2>
        <div className="mt-6 border-t border-gray-200">
            <dl className="divide-y divide-gray-200">
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Organization name</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.name}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Email address</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.email}</dd>
                </div>
                 <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Description</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.description || 'Not specified'}</dd>
                </div>
                <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Website</dt>
                    <dd className="mt-1 text-sm text-primary hover:underline sm:mt-0 sm:col-span-2"><a href={profile.website} target="_blank" rel="noopener noreferrer">{profile.website}</a></dd>
                </div>
                 <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-medium text-gray-500">Address</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{profile.address || 'Not specified'}</dd>
                </div>
            </dl>
        </div>
    </>
);


const ProfilePage: React.FC = () => {
    const { userId } = useParams<{ userId: string }>();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProfile = async () => {
            if (!userId) return;
            setLoading(true);
            try {
                const data = await api.getUserById(userId);
                setProfile(data);
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProfile();
    }, [userId]);

    if (loading) return <Spinner />;
    if (!profile) return <div className="text-center py-10">Profile not found.</div>;

    const isOwnProfile = currentUser?.id === profile.id;

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                 <BackButton />
                 <div className="bg-white p-8 rounded-lg shadow-md">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-3xl font-bold text-gray-900">{isOwnProfile ? 'My Profile' : `${profile.name}'s Profile`}</h1>
                        {isOwnProfile && (
                            <Link to="/profile/edit" className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-orange-600">
                                Edit Profile
                            </Link>
                        )}
                    </div>

                    {profile.role === UserRole.VOLUNTEER && <VolunteerProfile profile={profile} />}
                    {profile.role === UserRole.ORGANIZATION && <OrganizationProfile profile={profile} />}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
