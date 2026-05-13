import { Link } from 'react-router-dom';

const DashboardPage = () => {
  // Mock user data
  const user = {
    name: 'Ahmed Ben Ali',
    avatar: '/placeholder-avatar.jpg',
    memberSince: 'Janvier 2024',
    stats: {
      workouts: 42,
      checkins: 38,
      prs: 15,
      daysActive: 28
    },
    goals: [
      {
        id: '1',
        name: 'Prise de muscle',
        target: 80, // kg
        current: 75, // kg
        unit: 'kg'
      }
    ],
    recentWorkouts: [
      { date: '12 mai', exercise: 'Squat', weight: 100, reps: 10 },
      { date: '10 mai', exercise: 'Bench Press', weight: 60, reps: 12 },
      { date: '08 mai', exercise: 'Deadlift', weight: 120, reps: 8 }
    ],
    upcomingClasses: [
      { name: 'HIIT Intensif', time: '18:00', coach: 'Ahmed', spots: 3, booked: false },
      { name: 'Yoga Flow', time: '19:30', coach: 'Slim', spots: 0, booked: true },
      { name: 'CrossFit WOD', time: '17:00', coach: 'Ahmed', spots: 5, booked: false }
    ],
    lastCheckin: { date: '12 mai', gym: 'FitZone Tunis', duration: 90 },
    weeklyStreak: 4,
    nearbyActivities: [
      { name: 'FitZone Tunis', distance: '0.8 km', type: 'gym' },
      { name: 'Power Gym', distance: '1.2 km', type: 'gym' },
      { name: 'Yoga Studio', distance: '0.5 km', type: 'yoga' }
    ]
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Welcome Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="h-12 w-12 rounded-full border-2 border-gray-200 dark:border-gray-700"
          />
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Bonjour, {user.name} 👋
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Aujourd'hui, le 13 mai 2026
            </p>
          </div>
        </div>
        <div className="text-center text-gray-600 dark:text-gray-300">
          Vous vous êtes entraîné {user.stats.daysActive} jours cette semaine
        </div>
      </div>

      {/* Today's Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
              </svg>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Prochain cours</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{user.upcomingClasses[0]?.name || 'Aucun'}</p>
            <p className="text-xs font-medium">
              {user.upcomingClasses[0]?.time} • {user.upcomingClasses[0]?.spots} places
            </p>
            {user.upcomingClasses[0]?.booked ? (
              <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200 rounded">
                Réservé
              </span>
            ) : (
              <Link 
                to="/classes" 
                className="px-2 py-0.5 text-xs font-medium bg-primary text-white rounded hover:bg-primary-dark transition-colors"
              >
                Réserver
              </Link>
            )}
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Dernier enregistrement</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{user.lastCheckin?.gym || 'Aucun'}</p>
            <p className="text-xs font-medium">
              {user.lastCheckin?.date} • {user.lastCheckin?.duration} min
            </p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((dot, index) => (
                  <div 
                    key={index} 
                    className={`h-2 w-2 bg-${index < user.weeklyStreak ? 'primary' : 'gray-300'} rounded-full`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Série hebdomadaire</h3>
            <p className="text-xs font-medium text-gray-900 dark:text-gray-100">
              {user.weeklyStreak} jours
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              d'entraînement consécutifs
            </p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
              </svg>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Objectif actif</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {user.goals[0]?.name || 'Aucun objectif'}
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-1">
              <div 
                className={`h-2.5 bg-primary rounded-full transition-all 
                  ${user.goals[0] ? `w-${Math.min((user.goals[0].current / user.goals[0].target) * 100, 100)}` : 'w-0'}`}
              ></div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {user.goals[0] ? `${user.goals[0].current}/${user.goals[0].target} ${user.goals[0].unit}` : 'Fixez un objectif'}
            </p>
          </div>
        </div>
      </div>

      {/* Upcoming Classes */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Vos cours à venir
        </h3>
        <div className="overflow-x-auto">
          <div className="inline-flex space-x-4">
            {user.upcomingClasses.map((cls, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 w-56 bg-white dark:bg-gray-800 rounded-lg p-4 shadow hover:shadow-md transition-shadow flex-shrink-0"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{cls.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {cls.time} • {cls.coach}
                    </p>
                    <div className="mt-2">
                      <span className={`px-2 py-0.5 text-xs font-medium 
                        ${cls.spots > 0 ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'}
                      `}>
                        {cls.spots} places
                      </span>
                    </div>
                    {!cls.booked && cls.spots > 0 ? (
                      <Link 
                        to="/classes" 
                        className="mt-2 block w-full text-xs text-primary bg-primary/10 rounded hover:bg-primary/20 transition-colors text-center"
                      >
                        Réserver
                      </Link>
                    ) : cls.booked ? (
                      <span className="mt-2 block w-full text-xs text-gray-500 dark:text-gray-400 bg-gray-100 rounded hover:bg-gray-200 transition-colors text-center">
                        Réservé
                      </span>
                    ) : (
                      <span className="mt-2 block w-full text-xs text-gray-500 dark:text-gray-400 bg-gray-100 rounded hover:bg-gray-200 transition-colors text-center">
                        Complet
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Performance */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Vos dernières performances
        </h3>
        <div className="space-y-4">
          {user.recentWorkouts.map((workout, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  {workout.exercise}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {workout.date} • {workout.weight}kg × {workout.reps} reps
                </p>
                <div className="h-1 w-0.5 bg-gray-200 dark:bg-gray-700 rounded mt-2">
                  {/* Mini sparkline would go here */}
                </div>
              </div>
              <Link 
                to="/performance/log" 
                className="flex-shrink-0 text-xs text-primary hover:text-primary-dark transition-colors"
              >
                +
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Nearby Activities */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Activités à proximité
        </h3>
        <div className="space-y-3">
          {user.nearbyActivities.map((activity, index) => (
            <Link 
              key={index} 
              to="/discovery" 
              className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">{activity.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {activity.distance} • {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                </p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;