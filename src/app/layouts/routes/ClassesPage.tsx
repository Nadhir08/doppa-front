import { useState } from 'react';
import { Link } from 'react-router-dom';

const ClassesPage = () => {
  const [filters, setFilters] = useState({
    date: 'today',
    category: '',
    coach: '',
    gym: '',
    availableOnly: false
  });
  const [sortBy, setSortBy] = useState('time'); // time, name, spots

  // Mock classes data
  const mockClasses = [
    {
      id: '1',
      name: 'HIIT Intensif',
      category: 'HIIT',
      coach: 'Ahmed Ben Ali',
      gym: 'FitZone Tunis',
      date: '2026-05-13',
      time: '08:00',
      duration: 45,
      spotsAvailable: 8,
      spotsTotal: 15,
      description: 'Séance d\'entraînement par intervalles à haute intensité pour brûler les graisses et améliorer l\'endurance.',
      location: 'Salle A'
    },
    {
      id: '2',
      name: 'Yoga Flow',
      category: 'Yoga',
      coach: 'Slim Cherif',
      gym: 'FitZone Tunis',
      date: '2026-05-13',
      time: '10:30',
      duration: 60,
      spotsAvailable: 12,
      spotsTotal: 20,
      description: 'Séance de yoga dynamique qui enchaîne les postures en synchronisation avec la respiration.',
      location: 'Salle B'
    },
    {
      id: '3',
      name: 'Musculation Avancée',
      category: 'Strength',
      coach: 'Ahmed Ben Ali',
      gym: 'FitZone Tunis',
      date: '2026-05-13',
      time: '17:00',
      duration: 60,
      spotsAvailable: 5,
      spotsTotal: 12,
      description: 'Séance de musculation axée sur les techniques avancées pour maximiser la prise de muscle.',
      location: 'Salle de musculation'
    },
    {
      id: '4',
      name: 'CrossFit WOD',
      category: 'CrossFit',
      coach: 'Karim Jaziri',
      gym: 'CrossFit Carthage',
      date: '2026-05-13',
      time: '18:00',
      duration: 60,
      spotsAvailable: 3,
      spotsTotal: 10,
      description: 'Workout of the Day - Séance CrossFit variée combinant haltérophilie, gymnastique et cardio.',
      location: 'Box CrossFit'
    },
    {
      id: '5',
      name: 'Pilates Reformer',
      category: 'Pilates',
      coach: 'Leila Ben Youssef',
      gym: 'Elite Fitness',
      date: '2026-05-13',
      time: '19:00',
      duration: 50,
      spotsAvailable: 0,
      spotsTotal: 8,
      description: 'Séance de pilates sur réformateur pour renforcer les muscles profonds et améliorer la posture.',
      location: 'Studio Pilates'
    },
    {
      id: '6',
      name: 'Boxing Cardio',
      category: 'Boxing',
      coach: 'Youssef Trabelsi',
      gym: 'Power Gym',
      date: '2026-05-14',
      time: '07:00',
      duration: 50,
      spotsAvailable: 10,
      spotsTotal: 15,
      description: 'Séance de boxe cardio pour améliorer l\'endurance, la coordination et brûler des calories.',
      location: 'Ring de boxe'
    },
    {
      id: '7',
      name: 'Zumba Party',
      category: 'Zumba',
      coach: 'Nadia Khalfallah',
      gym: 'Power Gym',
      date: '2026-05-14',
      time: '19:30',
      duration: 45,
      spotsAvailable: 18,
      spotsTotal: 25,
      description: 'Séance de zumba festive pour danser, brûler des calories et s\'amuser en groupe.',
      location: 'Salle de cours collectifs'
    }
  ];

  // Filter classes based on selected filters
  const filteredClasses = mockClasses.filter(cls => {
    // Date filter
    if (filters.date !== 'today' && filters.date !== 'tomorrow' && filters.date !== 'this week') {
      // If not today/tomorrow/this week, we'd have a date picker - for mock we'll just show all
    } else if (filters.date === 'today') {
      // For mock, we'll assume all are today
    } else if (filters.date === 'tomorrow') {
      // For mock, we'll assume none are tomorrow (in real app we'd check date)
      return false;
    } else if (filters.date === 'this week') {
      // For mock, we'll show all (in real app we'd check if date is in current week)
    }

    // Category filter
    if (filters.category && cls.category !== filters.category) {
      return false;
    }

    // Coach filter
    if (filters.coach && cls.coach !== filters.coach) {
      return false;
    }

    // Gym filter
    if (filters.gym && cls.gym !== filters.gym) {
      return false;
    }

    // Available only filter
    if (filters.availableOnly && cls.spotsAvailable <= 0) {
      return false;
    }

    return true;
  });

  // Sort classes
  const sortedClasses = [...filteredClasses].sort((a, b) => {
    if (sortBy === 'time') {
      return a.time.localeCompare(b.time);
    } else if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'spots') {
      return b.spotsAvailable - a.spotsAvailable; // Descending (most available first)
    }
    return 0;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Cours collectifs
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Réservez vos cours préférés et suivez votre progression
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date
              </label>
              <div className="flex space-x-2">
                {[{label: "Aujourd'hui", value: 'today'},
                  {label: "Demain", value: 'tomorrow'},
                  {label: "Cette semaine", value: 'this week'}].map(({label, value}) => (
                  <button
                    key={value}
                    onClick={() => setFilters(prev => ({...prev, date: value}))}
                    className={`px-3 py-1 text-sm font-medium 
                      ${filters.date === value ? 'bg-primary text-white dark:bg-primary-dark' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'}
                      rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Catégorie
              </label>
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({...prev, category: e.target.value}))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Toutes les catégories</option>
                <option value="HIIT">HIIT</option>
                <option value="Yoga">Yoga</option>
                <option value="Strength">Musculation</option>
                <option value="CrossFit">CrossFit</option>
                <option value="Pilates">Pilates</option>
                <option value="Boxing">Boxing</option>
                <option value="Zumba">Zumba</option>
                <option value="Martial Arts">Arts martiaux</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Trier par
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="time">Heure</option>
                <option value="name">Nom</option>
                <option value="spots">Places disponibles</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex items-start">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={filters.availableOnly}
                onChange={(e) => setFilters(prev => ({...prev, availableOnly: e.target.checked}))}
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label className="text-sm text-gray-900 dark:text-gray-100">
                Afficher uniquement les cours avec des places disponibles
              </label>
            </div>
          </div>
        </div>

        {/* Classes List */}
        <div className="space-y-4">
          {sortedClasses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                Aucun cours ne correspond à vos filtres. Essayez d'élargir votre recherche.
              </p>
            </div>
          ) : (
            <>
              {sortedClasses.map(cls => (
                <Link
                  key={cls.id}
                  to={`/classes/${cls.id}`}
                  className="block bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Left side: Image/Placeholder */}
                    <div className="w-full md:w-48 h-32 md:h-auto bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <div className="text-gray-500 dark:text-gray-400 text-sm">
                        {cls.category}
                      </div>
                    </div>
                    {/* Right side: Details */}
                    <div className="p-4 flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {cls.name}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className={`px-2 py-0.5 text-xs font-medium 
                            ${cls.category === 'HIIT' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' :
                              cls.category === 'Yoga' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                              cls.category === 'Strength' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200' :
                              cls.category === 'CrossFit' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200' :
                              cls.category === 'Pilates' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-200' :
                              cls.category === 'Boxing' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-200' :
                              cls.category === 'Zumba' ? 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-200' :
                              'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'}
                          `}>
                            {cls.category}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                        {cls.description}
                      </p>
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">Date :</span>
                          <span>{new Date(cls.date).toLocaleDateString('fr-FR')} à {cls.time}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">Coach :</span>
                          <span>{cls.coach}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">Salle :</span>
                          <span>{cls.location}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700 dark:text-gray-300">Durée :</span>
                          <span>{cls.duration} min</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-0.5 text-xs font-medium 
                            ${cls.spotsAvailable > cls.spotsTotal * 0.5 ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                              cls.spotsAvailable > 0 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200' : 
                              'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'}
                          `}>
                            {cls.spotsAvailable}/{cls.spotsTotal} places
                          </span>
                        </div>
                        {cls.spotsAvailable > 0 ? (
                          <button
                            className="px-3 py-1 text-xs font-medium bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                          >
                            Réserver
                          </button>
                        ) : (
                          <span className="px-3 py-1 text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200 rounded">
                            Complet
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </>
          )}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-center">
          <button className="px-4 py-2 mr-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600">
            Précédent
          </button>
          <span className="px-4 py-2 text-gray-500 dark:text-gray-400">
            1 / 1
          </span>
          <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassesPage;