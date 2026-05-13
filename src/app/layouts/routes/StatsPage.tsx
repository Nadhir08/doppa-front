import { Link } from 'react-router-dom';

const StatsPage = () => {
  // Mock stats data
  const statsData = {
    weeklyActivity: [
      { day: 'Lun', count: 2 },
      { day: 'Mar', count: 1 },
      { day: 'Mer', count: 0 },
      { day: 'Jeu', count: 3 },
      { day: 'Ven', count: 2 },
      { day: 'Sam', count: 1 },
      { day: 'Dim', count: 0 }
    ],
    workoutsPerWeek: [
      { week: 'Sem 1', count: 3 },
      { week: 'Sem 2', count: 4 },
      { week: 'Sem 3', count: 2 },
      { week: 'Sem 4', count: 5 },
      { week: 'Sem 5', count: 3 },
      { week: 'Sem 6', count: 4 },
      { week: 'Sem 7', count: 3 },
      { week: 'Sem 8', count: 4 }
    ],
    volumeOverTime: [
      { month: 'Jan', volume: 800 },
      { month: 'Fév', volume: 950 },
      { month: 'Mar', volume: 1100 },
      { month: 'Avr', volume: 1050 },
      { month: 'Mai', volume: 1250 },
      { month: 'Jun', volume: 1300 }
    ],
    strengthData: {
      squat: [60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 120],
      benchPress: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 90],
      deadlift: [80, 90, 100, 110, 120, 130, 140, 140, 150, 150, 150, 150]
    },
    bodyData: {
      weight: [70, 71, 72, 73, 74, 75, 75, 75, 75, 75, 75, 75],
      bmi: [21.6, 21.9, 22.3, 22.6, 22.9, 23.1, 23.1, 23.1, 23.1, 23.1, 23.1, 23.1]
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Statistiques & Analyse
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Visualisez votre progression et analysez vos performances
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <Link 
              to="/stats" 
              className="px-4 py-2 text-sm font-medium 
                border-b-2 border-primary text-primary 
                hover:bg-primary/10 dark:hover:bg-primary/20"
            >
              Vue d'ensemble
            </Link>
            <Link 
              to="/stats/strength" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Force
            </Link>
            <Link 
              to="/stats/cardio" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cardio
            </Link>
            <Link 
              to="/stats/body" 
              className="px-4 py-2 text-sm font-medium 
                text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
                hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Corps
            </Link>
          </div>
        </div>

        {/* Overview Content (default tab) */}
        <div className="space-y-8">
          {/* Weekly Activity Heatmap */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Activité hebdomadaire
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
              <div className="space-y-4">
                {statsData.weeklyActivity.map((day, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="w-10 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                      {day.day}
                    </span>
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded">
                      <div 
                        className={`h-2 bg-primary rounded 
                          w-${Math.min((day.count / 3) * 100, 100)}%`}
                      ></div>
                    </div>
                    <span className="w-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      {day.count} séance{day.count > 1 ? 's' : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Workouts per Week Bar Chart */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Entraînements par semaine (8 dernières semaines)
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
              <div className="space-y-3">
                {statsData.workoutsPerWeek.map((week, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="w-10 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                      {week.week}
                    </span>
                    <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded">
                      <div 
                        className={`h-3 bg-primary rounded 
                          w-${Math.min((week.count / 5) * 100, 100)}%`}
                      ></div>
                    </div>
                    <span className="w-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      {week.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Volume Over Time Line Chart */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Volume d'entraînement au fil du temps
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
              <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded">
                {/* Line chart would go here */}
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                <span>Min: {Math.min(...statsData.volumeOverTime.map(m => m.volume))}kg</span>
                <span>Max: {Math.max(...statsData.volumeOverTime.map(m => m.volume))}kg</span>
              </div>
            </div>
          </div>

          {/* Consistency Score */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Score de régularité
            </h2>
            <div className="flex items-center justify-center space-x-6">
              <div className="relative h-16 w-16">
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 36 36" strokeWidth="2">
                  <circle className="stroke-gray-300 dark:stroke-gray-600 fill-none" cx="18" cy="18" r="15"></circle>
                  <circle className="stroke-primary dark:stroke-primary-dark fill-none" cx="18" cy="18" r="15" 
                    strokeDasharray="85, 100" strokeDashoffset="25" transform="rotate(-90 18 18)">
                  </circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-2xl font-bold text-primary dark:text-primary-dark">
                    85%
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Votre régularité d'entraînement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;