import { Link } from 'react-router-dom';

const GymListingPage = () => {
  // Mock gym data
  const mockGyms = [
    {
      id: '1',
      name: 'FitZone Tunis',
      type: ['gym', 'crossfit'],
      rating: 4.7,
      reviewCount: 124,
      distance: '0.8 km',
      image: '/placeholder-gym1.jpg',
      address: 'Avenue de la Liberté, Tunis'
    },
    {
      id: '2',
      name: 'Power Gym',
      type: ['gym', 'bodybuilding'],
      rating: 4.5,
      reviewCount: 89,
      distance: '1.2 km',
      image: '/placeholder-gym2.jpg',
      address: 'Rue de la République, Tunis'
    },
    {
      id: '3',
      name: 'Elite Fitness',
      type: ['gym', 'yoga', 'pilates'],
      rating: 4.9,
      reviewCount: 156,
      distance: '2.1 km',
      image: '/placeholder-gym3.jpg',
      address: 'Boulevard Abdelaziz Thâalbi, Tunis'
    },
    {
      id: '4',
      name: 'CrossFit Carthage',
      type: ['crossfit', 'hiit'],
      rating: 4.6,
      reviewCount: 67,
      distance: '3.5 km',
      image: '/placeholder-gym4.jpg',
      address: 'Zone industrielle, Carthage'
    },
    {
      id: '5',
      name: 'Yoga Studio',
      type: ['yoga', 'meditation'],
      rating: 4.8,
      reviewCount: 103,
      distance: '0.5 km',
      image: '/placeholder-gym5.jpg',
      address: 'Rue de Grèce, Sidi Bou Said'
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Trouvez votre salle de sport idéale
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Découvrez les meilleures salles de sport, studios et centres d'entraînement 
            près de chez vous en Tunisie.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-8 shadow">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <input
                type="text"
                placeholder="Rechercher par nom, type ou localisation..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex-1 min-w-0 md:w-32">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Tous les types</option>
                <option value="gym">Salle de sport</option>
                <option value="crossfit">CrossFit</option>
                <option value="yoga">Yoga</option>
                <option value="martial-arts">Arts martiaux</option>
                <option value="swimming">Natation</option>
                <option value="cycling">Cyclisme</option>
              </select>
            </div>
            <div className="flex-1 min-w-0 md:w-32">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Toute distance</option>
                <option value="1km">Moins de 1 km</option>
                <option value="5km">Moins de 5 km</option>
                <option value="10km">Moins de 10 km</option>
                <option value="20km">Moins de 20 km</option>
              </select>
            </div>
            <div className="flex-1 min-w-0 md:w-20">
              <button
                className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                Rechercher
              </button>
            </div>
          </div>
        </div>

        {/* Gym List */}
        <div className="space-y-6">
          {mockGyms.map(gym => (
            <Link
              key={gym.id}
              to={`/gyms/${gym.id}`}
              className="block bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-48 h-32 md:h-auto">
                  <img
                    src={gym.image}
                    alt={gym.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {gym.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.874a1 1 0 00-1.175 0l-2.88 1.874c-.784-.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.784-.57-.38-1.24.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/>
                      </svg>
                      <span>{gym.rating}</span>
                    </div>
                  </div>
                  <p className="mb-2 text-gray-600 dark:text-gray-300 line-clamp-2">
                    {gym.address}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {gym.type.map((type, index) => (
                      <span key={index} className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 rounded-full">
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      {gym.reviewCount} avis
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {gym.distance}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-center">
          <button className="px-4 py-2 mr-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600">
            Précédent
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
};

export default GymListingPage;