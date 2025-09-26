import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gray-900">
        <div className="absolute inset-0">
          <img className="w-full h-full object-cover" src="https://picsum.photos/1600/900?grayscale&blur=2" alt="Volunteers working together" />
          <div className="absolute inset-0 bg-gray-800 opacity-60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">Make a Difference in Your Community</h1>
          <p className="mt-6 max-w-lg mx-auto text-xl text-gray-300">
            Find volunteering opportunities or create your own event to bring people together for a good cause.
          </p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center sm:space-x-4 space-y-4 sm:space-y-0">
            <Link
              to="/opportunities"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark sm:px-10"
            >
              Find Opportunities
            </Link>
            <Link
              to="/dashboard?action=create"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-primary bg-white hover:bg-gray-50 sm:px-10"
            >
              Organize Event
            </Link>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gray-50 py-16 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold text-primary tracking-wide uppercase">Our Mission</h2>
            <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Empowering Change, Together
            </p>
            <p className="mt-5 max-w-2xl mx-auto text-xl text-gray-500">
              We believe that everyone has the power to create positive change. Our platform connects passionate individuals with organizations that are working to improve our communities, making it easier than ever to give back.
            </p>
          </div>
        </div>
      </div>
      
      {/* How it works Section */}
       <div className="py-16 bg-white sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base font-semibold text-primary tracking-wide uppercase">How It Works</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              A simple path to volunteering
            </p>
          </div>
          <div className="mt-10">
            <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              <div className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                    <ion-icon name="search-outline" size="large"></ion-icon>
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Discover</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500">
                  Browse a wide range of opportunities from trusted local organizations. Filter by your interests, skills, and availability to find the perfect match.
                </dd>
              </div>
              <div className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                    <ion-icon name="person-add-outline" size="large"></ion-icon>
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Connect</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500">
                  Sign up and apply for opportunities with a single click. Manage your applications and keep track of your upcoming volunteer events all in one place.
                </dd>
              </div>
              <div className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                    <ion-icon name="heart-outline" size="large"></ion-icon>
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Impact</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500">
                  Make a tangible difference. After your event, share your experience with the community and inspire others to get involved.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;