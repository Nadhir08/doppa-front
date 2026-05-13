import { Link } from 'react-router-dom';

const ProfilePage = () => {
  // Mock user data
  const user = {
    id: '1',
    fullName: 'Ahmed Ben Ali',
    avatar: '/placeholder-avatar.jpg',
    coverPhoto: '/placeholder-cover.jpg',
    dateOfBirth: '1990-05-15',
    age: 36,
    gender: 'male',
    phone: '+216 12 345 678',
    email: 'ahmed@example.com',
    memberSince: 'Janvier 2024',
    gymName: 'FitZone Tunis',
    stats: {
      workouts: 42,
      checkins: 38,
      prs: 15,
      daysActive: 28
    },
    bodyStats: {
      weight: 75, // kg
      height: 180, // cm
      bmi: 23.1,
      targetWeight: 80,
      history: [
        { date: '2024-01-15', weight: 70 },
        { date: '2024-03-15', weight: 72 },
        { date: '2024-06-15', weight: 74 },
        { date: '2024-09-15', weight: 75 },
        { date: '2024-12-15', weight: 75 },
        { date: '2025-03-15', weight: 75 },
        { date: '2025-06-15', weight: 75 },
        { date: '2025-09-15', weight: 75 },
        { date: '2025-12-15', weight: 75 },
        { date: '2026-03-15', weight: 75 },
        { date: '2026-06-15', weight: 75 }
      ]
    },
    goals: [
      {
        id: '1',
        name: 'Prise de muscle',
        target: 80, // kg
        current: 75, // kg
        unit: 'kg',
        history: [
          { date: '2024-01-15', value: 70 },
          { date: '2024-06-15', value: 72 },
          { date: '2024-12-15', value: 74 },
          { date: '2025-06-15', value: 75 },
          { date: '2026-06-15', value: 75 }
        ]
      }
    ],
    badges: [
      { id: '1', name: 'Première enregistrement', date: '2024-02-01', icon: 'check-in' },
      { id: '2', name: '10 cours suivis', date: '2024-05-15', icon: 'dumbbell' },
      { id: '3', name: 'Nouveau record', date: '2024-08-20', icon: 'trophy' },
      { id: '4', name: 'Série de 7 jours', date: '2024-10-10', icon: 'fire' },
      { id: '5', name: '50 entraînements', date: '2025-03-05', icon: 'calories' }
    ]
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="relative">
            <img 
              src={user.coverPhoto} 
              alt="Cover photo" 
              className="w-full h-48 object-cover rounded-t-lg"
            >
            </img>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
              <img 
                src={user.avatar} 
                alt={user.fullName} 
                className="h-20 w-20 rounded-full border-4 border-white dark:border-gray-800 -mt-10"
              />
              <div className="mt-4 text-center">
                <h2 className="text-xl font-bold text-white">{user.fullName}</h2>
                <div className="flex items-center justify-center space-x-3 text-sm text-white/90 mt-1">
                  <span>{user.age} ans</span>
                  <span className="w-0.5 h-0.5 bg-white rounded-full"></span>
                  <span>{user.gender === 'male' ? 'Homme' : user.gender === 'female' ? 'Femme' : 'Autre'}</span>
                </div>
                <p className="text-sm text-white/80 mt-2">
                  Membre depuis {user.memberSince} • {user.gymName}
                </p>
                <Link 
                  to="/profile/edit" 
                  className="mt-3 inline-flex items-center px-3 py-1 text-xs font-medium bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
                >
                  Modifier le profil
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.workouts}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Entraînements</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.checkins}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Enregistrements</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.prs}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Records personnels</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow">
            <div className="text-primary text-2xl font-bold">{user.stats.daysActive}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Jours actifs</div>
          </div>
        </div>

        {/* Body Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Statistiques corporelles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-primary text-2xl font-bold">{user.bodyStats.weight}kg</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Poids</div>
              </div>
              <div className="text-center">
                <div className="text-primary text-2xl font-bold">{user.bodyStats.height}cm</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Taille</div>
              </div>
              <div className="text-center">
                <div className="text-primary text-2xl font-bold">{user.bodyStats.bmi}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">IMC</div>
              </div>
            </div>
             <div className="mt-4">
               <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                 Évolution du poids
               </h4>
              <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded">
                {/* Weight progression chart would go here */}
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>Min: {Math.min(...user.bodyStats.history.map(h => h.weight))}kg</span>
                <span>Max: {Math.max(...user.bodyStats.history.map(h => h.weight))}kg</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fitness Goals */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Objectifs fitness
            </h3>
            {user.goals.map((goal, index) => (
              <div key={index} className="mb-6 last:mb-0">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{goal.name}</h4>
                  <span className={`text-xs font-medium 
                    ${goal.current >= goal.target ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200'}
                  `}>
                    {goal.current >= goal.target ? 'Atteint' : 'En cours'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 bg-primary rounded-full transition-all 
                      w-${Math.min((goal.current / goal.target) * 100, 100)}`}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {goal.current}/{goal.target} {goal.unit}
                </div>
                <div className="mt-2 flex items-center space-x-3">
                  <div className="flex-1 space-x-2">
                    {[1, 2, 3, 4, 5].map((dot, idx) => (
                      <div 
                        key={idx} 
                        className={`h-2 w-2 bg-${idx < Math.floor((goal.current / goal.target) * 5) ? 'primary' : 'gray-300'} rounded-full`}
                      />
                    ))}
                  </div>
                  <span className="text-xs">
                    {Math.min(Math.floor((goal.current / goal.target) * 100), 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges & Achievements */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Badges & Réalisations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {user.badges.map(badge => (
                <div key={badge.id} className="bg-gray-50 dark:bg-gray-800 p-4 text-center rounded-lg">
                  <div className="h-10 w-10 mx-auto mb-2 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    {/* Icon would go here based on badge.icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{badge.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(badge.date).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;