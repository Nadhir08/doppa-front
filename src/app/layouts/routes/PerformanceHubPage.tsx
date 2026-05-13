import { Link } from 'react-router-dom';

const PerformanceHubPage = () => {
  // Mock user performance data
  const user = {
    recentWorkouts: [
      { id: '1', date: '12 mai', exercise: 'Squat', weight: 100, reps: 10, duration: 45 },
      { id: '2', date: '10 mai', exercise: 'Bench Press', weight: 60, reps: 12, duration: 40 },
      { id: '3', date: '08 mai', exercise: 'Deadlift', weight: 120, reps: 8, duration: 50 },
      { id: '4', date: '05 mai', exercise: 'Pull-ups', weight: 0, reps: 15, duration: 20 },
      { id: '5', date: '03 mai', exercise: 'Running', distance: 5, duration: 25 }
    ],
    personalRecords: [
      { id: '1', exercise: 'Squat', value: 120, unit: 'kg', date: '12 mai 2026', change: '+5 kg' },
      { id: '2', exercise: 'Bench Press', value: 90, unit: 'kg', date: '08 mai 2026', change: '=' },
      { id: '3', exercise: 'Deadlift', value: 150, unit: 'kg', date: '01 mai 2026', change: '+10 kg' },
      { id: '4', exercise: 'Pull-ups', value: 15, unit: 'reps', date: '10 mai 2026', change: '+2' }
    ],
    stats: {
      weeklyVolume: 1250, // kg
      monthlyVolume: 4800, // kg
      avgWorkoutsPerWeek: 4.2,
      consistencyScore: 85
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Hub de performance
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Suivez vos entraînements, vos records et votre progression
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.weeklyVolume}kg</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Volume hebdomadaire</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.monthlyVolume}kg</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Volume mensuel</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.avgWorkoutsPerWeek}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Entraînements/semaine</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.consistencyScore}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Score de régularité</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <Link 
              to="/performance" 
              className="px-4 py-2 text-sm font-medium 
                border-b-2 border-primary text-primary 
                hover:bg-primary/10 dark:hover:bg-primary/20"
            >
              Vue d'ensemble
            </Link>
            <Link 
              to="/performance/pr" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Records personnels
            </Link>
            <Link 
              to="/performance/log" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Enregistrer un entraînement
            </Link>
            <Link 
              to="/performance/history" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Historique
            </Link>
            <Link 
              to="/stats" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Statistiques
            </Link>
          </div>
        </div>

        {/* Overview Content (default tab) */}
        <div className="space-y-8">
          {/* Recent Workouts */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Vos derniers entraînements
            </h2>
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
                      {workout.date} • 
                      {workout.weight > 0 ? `${workout.weight}kg × ${workout.reps} reps` : 
                        workout.distance > 0 ? `${workout.distance}km` : 
                        `${workout.reps} reps`}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Durée : {workout.duration} min
                    </p>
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

          {/* Personal Records Summary */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Vos records personnels
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {user.personalRecords.map((pr, index) => (
                <div 
                  key={index} 
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow"
                >
                  <div className="text-primary text-2xl font-bold mb-2">
                    {pr.value}{pr.unit === 'kg' ? '' : pr.unit === 'reps' ? '' : ''}
                  </div>
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {pr.exercise}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {pr.date} {pr.change.includes('+') ? 
                      <span className="text-green-600">{pr.change}</span> : 
                      pr.change.includes('-') ? 
                        <span className="text-red-600">{pr.change}</span> : 
                        <span className="text-gray-600">{pr.change}</span>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/performance/log" 
              className="flex-1 md:w-1/3 bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition-shadow flex-col h-full"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Enregistrer un entraînement
              </h3>
              <p className="text-gray-600 dark:text-gray-300 flex-1">
                Ajoutez votre séance d'entraînement du jour
              </p>
            </Link>
            
            <Link 
              to="/performance/pr" 
              className="flex-1 md:w-1/3 bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition-shadow flex-col h-full"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Voir vos records
              </h3>
              <p className="text-gray-600 dark:text-gray-300 flex-1">
                Suivez l'évolution de vos meilleures performances
              </p>
            </Link>
            
            <Link 
              to="/stats" 
              className="flex-1 md:w-1/3 bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition-shadow flex-col h-full"
            >
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Analyser vos statistiques
              </h3>
              <p className="text-gray-600 dark:text-gray-300 flex-1">
                Graphiques détaillés de votre progression
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceHubPage;