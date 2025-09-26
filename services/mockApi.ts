
import { User, Opportunity, UserRole, BlogPost, Applicant } from '../types';

// Fix: Define an internal user type that includes the password to avoid polluting the domain `User` type.
type UserWithPassword = User & { password?: string };

// Initialize with some seed data
const initSeedData = () => {
  if (!localStorage.getItem('users')) {
    // Fix: Use UserWithPassword for initial seed data.
    const initialUsers: UserWithPassword[] = [
      { id: 'org1', email: 'org@example.com', password: 'password', role: UserRole.ORGANIZATION, name: 'Green Earth Foundation', description: 'Dedicated to planting trees and cleaning parks.', website: 'https://greenearth.org', address: '123 Nature Lane' },
      { id: 'vol1', email: 'volunteer@example.com', password: 'password', role: UserRole.VOLUNTEER, name: 'John Doe', skills: ['Gardening', 'Event Planning'], interests: ['Environment', 'Community'], availability: 'Weekends', points: 10 },
    ];
    localStorage.setItem('users', JSON.stringify(initialUsers));
  }

  if (!localStorage.getItem('opportunities')) {
    const initialOpportunities: Opportunity[] = [
      { id: 'opp1', organizationId: 'org1', organizationName: 'Green Earth Foundation', title: 'Community Park Cleanup', description: 'Join us for a day of cleaning and beautifying Central Park. Gloves and tools will be provided.', date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), location: 'Central Park', requiredSkills: ['Teamwork'], category: 'Environment', points: 2, applicants: [] },
      { id: 'opp2', organizationId: 'org1', organizationName: 'Green Earth Foundation', title: 'Annual Tree Planting Day', description: 'Help us plant 500 new saplings in the city outskirts. A great event for families!', date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), location: 'City Outskirts', requiredSkills: ['Gardening', 'Physical Fitness'], category: 'Environment', points: 3, applicants: [{ volunteerId: 'vol1', status: 'completed' }] },
    ];
    localStorage.setItem('opportunities', JSON.stringify(initialOpportunities));
  }
  
  if (!localStorage.getItem('blogPosts')) {
    const initialBlogPosts: BlogPost[] = [
        { id: 'post1', authorId: 'vol1', authorName: 'John Doe', title: 'My First Cleanup Event!', content: 'It was an amazing experience working with the Green Earth Foundation. We collected over 50 bags of trash and met so many passionate people. Can\'t wait for the next one!', createdAt: new Date().toISOString() },
    ];
    localStorage.setItem('blogPosts', JSON.stringify(initialBlogPosts));
  }
};

initSeedData();

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Fix: Update function signatures to use the internal UserWithPassword type.
const getUsers = (): UserWithPassword[] => JSON.parse(localStorage.getItem('users') || '[]');
const getOpportunities = (): Opportunity[] => JSON.parse(localStorage.getItem('opportunities') || '[]');
const getBlogPosts = (): BlogPost[] => JSON.parse(localStorage.getItem('blogPosts') || '[]');

const saveUsers = (users: UserWithPassword[]) => localStorage.setItem('users', JSON.stringify(users));
const saveOpportunities = (opportunities: Opportunity[]) => localStorage.setItem('opportunities', JSON.stringify(opportunities));
const saveBlogPosts = (posts: BlogPost[]) => localStorage.setItem('blogPosts', JSON.stringify(posts));

// --- Auth ---
export type SignupData = Omit<User, 'id'> & { password?: string };

export const login = async (email: string, password?: string): Promise<User | null> => {
  await delay(500);
  const users = getUsers();
  const user = users.find(u => u.email === email);
  // In a real app, password would be hashed and checked
  if (user) {
    // Fix: Remove password safely without `as any`.
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  throw new Error('Invalid credentials');
};

export const signup = async (userData: SignupData): Promise<User | null> => {
    await delay(500);
    const users = getUsers();
    if (users.some(u => u.email === userData.email)) {
        throw new Error('User with this email already exists.');
    }
    // Fix: Use UserWithPassword for newUser and remove password safely.
    const newUser: UserWithPassword = { ...userData, id: `user${Date.now()}`, points: 0 };
    const { password, ...userWithoutPassword } = newUser;
    users.push(newUser);
    saveUsers(users);
    return userWithoutPassword;
};

export const getUserById = async (userId: string): Promise<User | null> => {
    await delay(200);
    const users = getUsers();
    const user = users.find(u => u.id === userId);
    if (user) {
        // Fix: Remove password safely without `as any`.
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    return null;
}

export const updateUser = async (userId: string, userData: Partial<User>): Promise<User> => {
    await delay(500);
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        throw new Error('User not found');
    }
    // Prevent email and role changes
    const { email, role, ...updatableData } = userData;
    users[userIndex] = { ...users[userIndex], ...updatableData };
    saveUsers(users);

    const { password, ...userWithoutPassword } = users[userIndex];
    return userWithoutPassword;
};

// --- Opportunities ---
export const fetchOpportunities = async (): Promise<Opportunity[]> => {
    await delay(500);
    return getOpportunities();
};

export const fetchOpportunityById = async (id: string): Promise<Opportunity | null> => {
    await delay(300);
    return getOpportunities().find(o => o.id === id) || null;
};

export const fetchOpportunitiesByOrg = async (orgId: string): Promise<Opportunity[]> => {
    await delay(400);
    return getOpportunities().filter(o => o.organizationId === orgId);
}

export const fetchOpportunitiesForVolunteer = async (volunteerId: string): Promise<Opportunity[]> => {
    await delay(400);
    return getOpportunities().filter(o => o.applicants.some(a => a.volunteerId === volunteerId));
}

export const createOpportunity = async (oppData: Omit<Opportunity, 'id' | 'applicants' | 'organizationName'>): Promise<Opportunity> => {
    await delay(600);
    const opportunities = getOpportunities();
    const org = await getUserById(oppData.organizationId);
    if (!org) throw new Error("Organization not found");
    const newOpportunity: Opportunity = { ...oppData, id: `opp${Date.now()}`, applicants: [], organizationName: org.name };
    opportunities.push(newOpportunity);
    saveOpportunities(opportunities);
    return newOpportunity;
}

export const updateOpportunity = async (oppId: string, oppData: Partial<Opportunity>): Promise<Opportunity> => {
    await delay(600);
    let opportunities = getOpportunities();
    const index = opportunities.findIndex(o => o.id === oppId);
    if(index === -1) throw new Error("Opportunity not found");
    opportunities[index] = { ...opportunities[index], ...oppData };
    saveOpportunities(opportunities);
    return opportunities[index];
}

export const deleteOpportunity = async (oppId: string): Promise<void> => {
    await delay(700);
    let opportunities = getOpportunities();
    opportunities = opportunities.filter(o => o.id !== oppId);
    saveOpportunities(opportunities);
}

export const applyToOpportunity = async (oppId: string, volunteerId: string): Promise<Opportunity> => {
    await delay(400);
    let opportunities = getOpportunities();
    const opp = opportunities.find(o => o.id === oppId);
    if (!opp) throw new Error('Opportunity not found');
    
    if (!opp.applicants.some(a => a.volunteerId === volunteerId)) {
        opp.applicants.push({ volunteerId, status: 'applied' });
        // Points are now awarded on completion, not application
        saveOpportunities(opportunities);
    }
    return opp;
}

export const completeOpportunity = async (oppId: string, volunteerId: string): Promise<void> => {
    await delay(500);
    let opportunities = getOpportunities();
    const oppIndex = opportunities.findIndex(o => o.id === oppId);
    if (oppIndex === -1) throw new Error('Opportunity not found');

    const opp = opportunities[oppIndex];
    const applicantIndex = opp.applicants.findIndex(a => a.volunteerId === volunteerId);

    if (applicantIndex === -1 || opp.applicants[applicantIndex].status === 'completed') {
        // Not applied or already completed, do nothing.
        return;
    }
    
    // Mark as completed
    opp.applicants[applicantIndex].status = 'completed';

    // Add points to the volunteer
    let users = getUsers();
    const userIndex = users.findIndex(u => u.id === volunteerId);
    if (userIndex > -1) {
        users[userIndex].points = (users[userIndex].points || 0) + opp.points;
        saveUsers(users);
    }

    saveOpportunities(opportunities);
}


// --- Community ---
export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
    await delay(500);
    return getBlogPosts().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};