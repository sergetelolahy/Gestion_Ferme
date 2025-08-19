import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


function Headers({ icon, title, description, boutton, CartNav }) {
  return (
    <header className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white rounded-lg shadow-xs border border-gray-200">
              <FontAwesomeIcon 
                icon={icon} 
                className="text-indigo-600 text-xl" 
              />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              {title}
            </h1>
          </div>
          
          {description && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-gray-600">
              <p className="text-sm md:text-base">
                {description}
              </p>
              {boutton && (
                <div className="flex-shrink-0">
                  {boutton}
                </div>
              )}
            </div>
          )}
        </div>
        
        {CartNav && (
          <div className="flex-shrink-0">
            {CartNav}
          </div>
        )}
      </div>
    </header>
  );
}

export default Headers;
