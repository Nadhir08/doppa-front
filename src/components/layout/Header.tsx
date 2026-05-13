import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <button 
            id="sidebar-toggle" 
            className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="space-x-2">
            <span className="text-sm font-medium text-gray-900 dark:text-white">Welcome back,</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">Ahmed</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button 
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.108V11a2.002 2.002 0 10-4 0v3.108a2.032 2.032 0 01-0.595-1.405L11 12h-4a2 2 0 100 4h5z" />
              </svg>
            </button>
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full w-3 h-3 flex items-center justify-center">3</span>
          </div>
          <div className="relative">
            <button 
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h3m8 9V7m-8 9h3m-13 0H6a2 2 0 01-2-2V7a2 2 0 012-2h3l5 5 5-5h3a2 2 0 012 2v9a2 2 0 01-2 2h-1z" />
              </svg>
            </button>
          </div>
          <img 
            src="/placeholder-avatar.jpg" 
            alt="User Avatar" 
            className="h-10 w-10 rounded-full border-2 border-gray-200 dark:border-gray-700"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;