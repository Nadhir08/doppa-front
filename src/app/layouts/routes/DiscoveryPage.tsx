import { useState } from 'react';
import { Link } from 'react-router-dom';

const DiscoveryPage = () => {
  const [filters, setFilters] = useState({
    activityType: '',
    distance: '10km',
    openNow: false,
    minRating: 0
  });
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [location, setLocation] = useState('Tunis, Tunisie');

  // Mock activities/gyms data
  const mockActivities = [
    {
      id: '1',
      name: 'FitZone Tunis',
      type: ['gym', 'crossfit', 'bodybuilding'],
      rating: 4.7,
      reviewCount: 124,
      distance: '0.8 km',
      openNow: true,
      price: 'À partir de 49 DT/mois',
      image: '/placeholder-gym1.jpg',
      address: 'Avenue de la Liberté, Tunis 1002',
      openingHours: '06:00 - 22:00',
      coordinates: { lat: 36.8065, lng: 10.1815 }
    },
    {
      id: '2',
      name: 'Power Gym',
      type: ['gym', 'bodybuilding', 'powerlifting'],
      rating: 4.5,
      reviewCount: 89,
      distance: '1.2 km',
      openNow: true,
      price: 'À partir de 39 DT/mois',
      image: '/placeholder-gym2.jpg',
      address: 'Rue de la République, Tunis 1000',
      openingHours: '05:00 - 23:00',
      coordinates: { lat: 36.8021, lng: 10.1832 }
    },
    {
      id: '3',
      name: 'Elite Fitness',
      type: ['gym', 'yoga', 'pilates', 'zumba'],
      rating: 4.9,
      reviewCount: 156,
      distance: '2.1 km',
      openNow: true,
      price: 'À partir de 59 DT/mois',
      image: '/placeholder-gym3.jpg',
      address: 'Boulevard Abdelaziz Thâalbi, Tunis 1003',
      openingHours: '07:00 - 21:00',
      coordinates: { lat: 36.8125, lng: 10.1789 }
    },
    {
      id: '4',
      name: 'CrossFit Carthage',
      type: ['crossfit', 'hiit', 'strength'],
      rating: 4.6,
      reviewCount: 67,
      distance: '3.5 km',
      openNow: true,
      price: 'À partir de 69 DT/mois',
      image: '/placeholder-gym4.jpg',
      address: 'Zone industrielle, Carthage 2016',
      openingHours: '06:00 - 22:00',
      coordinates: { lat: 36.8512, lng: 10.3256 }
    },
    {
      id: '5',
      name: 'Yoga Studio',
      type: ['yoga', 'meditation', 'pilates'],
      rating: 4.8,
      reviewCount: 103,
      distance: '0.5 km',
      openNow: false, // Closed today
      price: 'À partir de 35 DT/mois',
      image: '/placeholder-gym5.jpg',
      address: 'Rue de Grèce, Sidi Bou Said 2026',
      openingHours: '08:00 - 20:00',
      coordinates: { lat: 36.8721, lng: 10.3289 }
    },
    {
      id: '6',
      name: 'Olympic Pool Tunis',
      type: ['swimming', 'aquafitness'],
      rating: 4.4,
      reviewCount: 76,
      distance: '4.2 km',
      openNow: true,
      price: 'À partir de 45 DT/mois',
      image: '/placeholder-pool1.jpg',
      address: 'Avenue de la Marine, Tunis 1005',
      openingHours: '06:00 - 21:00',
      coordinates: { lat: 36.8201, lng: 10.1954 }
    },
    {
      id: '7',
      name: 'Dar Sabra Equestrian Center',
      type: ['horseback-riding', 'dressage'],
      rating: 4.7,
      reviewCount: 42,
      distance: '8.5 km',
      openNow: true,
      price: 'À partir de 70 DT/séance',
      image: '/placeholder-equestrian1.jpg',
      address: 'Route de la Marsa, La Marsa 2070',
      openingHours: '07:00 - 19:00',
      coordinates: { lat: 36.8912, lng: 10.3321 }
    }
  ];

  // Filter activities based on selected filters
  const filteredActivities = mockActivities.filter(activity => {
    // Activity type filter
    if (filters.activityType && !activity.type.includes(filters.activityType)) {
      return false;
    }

    // Distance filter
    const distanceValue = parseFloat(filters.distance);
    const activityDistance = parseFloat(activity.distance);
    if (activityDistance > distanceValue) {
      return false;
    }

    // Open now filter
    if (filters.openNow && !activity.openNow) {
      return false;
    }

    // Rating filter
    if (activity.rating < filters.minRating) {
      return false;
    }

    return true;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Découvrez des activités près de chez vous
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Trouvez des salles de sport, studios et centres d'entraînement 
                dans votre région
              </p>
            </div>
            <div className="flex space-x-3">
              <input
                type="text"
                placeholder="Rechercher une localité..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary w-48"
              />
              <button
                onClick={() => {
                  // In a real app, we'd use geolocation API
                  setLocation('Position actuelle');
                }}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                Ma position
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type d'activité
              </label>
              <select
                value={filters.activityType}
                onChange={(e) => setFilters(prev => ({...prev, activityType: e.target.value}))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Tous les types</option>
                <option value="gym">Salle de sport</option>
                <option value="crossfit">CrossFit</option>
                <option value="yoga">Yoga</option>
                <option value="pilates">Pilates</option>
                <option value="zumba">Zumba</option>
                <option value="swimming">Natation</option>
                <option value="martial-arts">Arts martiaux</option>
                <option value="boxing">Boxe</option>
                <option value="horseback-riding">Équitation</option>
                <option value="dance">Danse</option>
                <option value="climbing">Escalade</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Distance
              </label>
              <select
                value={filters.distance}
                onChange={(e) => setFilters(prev => ({...prev, distance: e.target.value}))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="5km">5 km</option>
                <option value="10km">10 km</option>
                <option value="20km">20 km</option>
                <option value="50km">50 km</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Ouvert maintenant
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.openNow}
                  onChange={(e) => setFilters(prev => ({...prev, openNow: e.target.checked}))}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Note minimale
              </label>
              <select
                value={filters.minRating.toString()}
                onChange={(e) => setFilters(prev => ({...prev, minRating: parseFloat(e.target.value)}))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="0">0★</option>
                <option value="1">1★</option>
                <option value="2">2★</option>
                <option value="3">3★</option>
                <option value="4">4★</option>
                <option value="5">5★</option>
              </select>
            </div>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="mb-6 flex justify-end space-x-2">
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1 text-sm font-medium 
              ${viewMode === 'list' ? 'bg-primary text-white dark:bg-primary-dark' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'}
              rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors`}
          >
            Liste
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-3 py-1 text-sm font-medium 
              ${viewMode === 'map' ? 'bg-primary text-white dark:bg-primary-dark' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'}
              rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors`}
          >
            Carte
          </button>
        </div>

        {/* Activities List or Map */}
        {viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredActivities.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                  Aucune activité ne correspond à vos filtres. Essayez d'élargir votre recherche.
                </p>
              </div>
            ) : (
              <>
                {filteredActivities.map(activity => (
                  <Link
                    key={activity.id}
                    to={`/discovery/${activity.id}`}
                    className="block bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Left side: Image */}
                      <div className="w-full md:w-48 h-32 md:h-auto">
                        <img
                          src={activity.image}
                          alt={activity.name}
                          className="w-full h-full object-cover"
                        >
                        </img>
                        {activity.openNow ? (
                          <div className="absolute -top-2 -left-2 bg-green-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                            Ouvert
                          </div>
                        ) : (
                          <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                            Fermé
                          </div>
                        )}
                      </div>
                      {/* Right side: Details */}
                      <div className="p-4 flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            {activity.name}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm">
                            <span className={`px-2 py-0.5 text-xs font-medium 
                              ${activity.type[0] === 'gym' ? 'bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-200' :
                                activity.type[0] === 'yoga' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                                activity.type[0] === 'swimming' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200' :
                                activity.type[0] === 'crossfit' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200' :
                                'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'}
                            `}>
                              {activity.type[0].charAt(0).toUpperCase() + activity.type[0].slice(1)}
                            </span>
                            <div className="flex items-center space-x-2">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.874a1 1 0 00-.364 1.118l-2.88 1.874c-.784-.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.784-.57-.38-1.24.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/>
                              </svg>
                              <span>{activity.rating}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                          {activity.address}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {activity.type.slice(0, 3).map((type, index) => (
                            <span key={index} className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 rounded-full">
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </span>
                          ))}
                          {activity.type.length > 3 && (
                            <span className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 rounded-full">
                              +{activity.type.length - 3} plus
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">
                            {activity.distance}
                          </span>
                          <span className="text-gray-500 dark:text-gray-400">
                            {activity.reviewCount} avis
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </>
            )}
          </div>
        ) : (
          <>
            {/* Map View */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow h-96">
              <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
                Carte interactive - À implémenter avec une bibliothèque de cartes (Mapbox, Google Maps, etc.)
              </div>
            </div>
          </>
        )}

        {/* Load More Button (for infinite scroll in real app) */}
        <div className="mt-8 flex justify-center">
          <button className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
            Charger plus d'activités
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryPage;