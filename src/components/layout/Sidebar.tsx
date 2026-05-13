import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Doppa</h2>
        <nav>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Dashboard
          </NavLink>
          <NavLink 
            to="/profile" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Profile
          </NavLink>
          <NavLink 
            to="/checkin" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Check-in
          </NavLink>
          <NavLink 
            to="/classes" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Classes
          </NavLink>
          <NavLink 
            to="/performance" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Performance
          </NavLink>
          <NavLink 
            to="/discovery" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Discovery
          </NavLink>
          <NavLink 
            to="/membership" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Membership
          </NavLink>
          <NavLink 
            to="/coach" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Coach
          </NavLink>
          <NavLink 
            to="/notifications" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Notifications
          </NavLink>
          <NavLink 
            to="/settings" 
            className={({ isActive }) => `
              flex items-center p-3 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 
              rounded-md ${isActive ? 'bg-primary text-white dark:bg-primary-dark' : ''}
            `}
          >
            Settings
          </NavLink>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;