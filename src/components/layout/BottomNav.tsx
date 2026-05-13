import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  return (
    <nav className="hidden md:block bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="flex justify-around px-4 py-3">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `
            flex flex-col items-center text-sm font-medium 
            text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
            ${isActive ? 'text-primary dark:text-primary-dark' : ''}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink 
          to="/checkin" 
          className={({ isActive }) => `
            flex flex-col items-center text-sm font-medium 
            text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
            ${isActive ? 'text-primary dark:text-primary-dark' : ''}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Check-in</span>
        </NavLink>
        
        <NavLink 
          to="/classes" 
          className={({ isActive }) => `
            flex flex-col items-center text-sm font-medium 
            text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
            ${isActive ? 'text-primary dark:text-primary-dark' : ''}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
          </svg>
          <span>Classes</span>
        </NavLink>
        
        <NavLink 
          to="/discovery" 
          className={({ isActive }) => `
            flex flex-col items-center text-sm font-medium 
            text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
            ${isActive ? 'text-primary dark:text-primary-dark' : ''}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Discovery</span>
        </NavLink>
        
        <NavLink 
          to="/profile" 
          className={({ isActive }) => `
            flex flex-col items-center text-sm font-medium 
            text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
            ${isActive ? 'text-primary dark:text-primary-dark' : ''}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;