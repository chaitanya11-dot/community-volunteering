
import React, { useState, useEffect } from 'react';
import { BlogPost } from '../types';
import * as api from '../services/mockApi';
import Spinner from '../components/Spinner';

const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
        <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800">{post.title}</h3>
            <p className="text-md text-gray-500 mt-2">by <span className="font-semibold text-primary">{post.authorName}</span> on {new Date(post.createdAt).toLocaleDateString()}</p>
            <p className="mt-4 text-gray-600 leading-relaxed">{post.content}</p>
        </div>
    </div>
);


const CommunityPage: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
        setLoading(true);
        try {
            const data = await api.fetchBlogPosts();
            setPosts(data);
        } catch (error) {
            console.error("Failed to fetch blog posts:", error);
        } finally {
            setLoading(false);
        }
    };
    loadPosts();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900">Community Stories</h1>
                <p className="mt-4 text-lg text-gray-600">Read about the experiences and impact our volunteers are making.</p>
            </div>

            {posts.length > 0 ? (
                <div className="space-y-8">
                    {posts.map(post => <BlogPostCard key={post.id} post={post} />)}
                </div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-xl text-gray-500">No stories have been shared yet.</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default CommunityPage;
