import React from 'react';
import { BeakerIcon } from '@heroicons/react/24/outline';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <BeakerIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-700 font-medium">BloodFlow Blood Management</span>
          </div>
          <div className="text-gray-500 text-sm">
            Saving lives, one drop at a time
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 