
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold">VolunteerConnect</h3>
            <p className="mt-2 text-gray-400">Building stronger communities, one volunteer at a time.</p>
          </div>
          <div>
            <h4 className="text-md font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              <li><Link to="/opportunities" className="hover:text-primary-light">Find Opportunities</Link></li>
              <li><Link to="/community" className="hover:text-primary-light">Community</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-md font-semibold">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-primary-light">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-light">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-md font-semibold">Connect</h4>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-light"><span className="sr-only">Facebook</span><ion-icon name="logo-facebook" size="large"></ion-icon></a>
              <a href="#" className="text-gray-400 hover:text-primary-light"><span className="sr-only">Twitter</span><ion-icon name="logo-twitter" size="large"></ion-icon></a>
              <a href="#" className="text-gray-400 hover:text-primary-light"><span className="sr-only">Instagram</span><ion-icon name="logo-instagram" size="large"></ion-icon></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} VolunteerConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
