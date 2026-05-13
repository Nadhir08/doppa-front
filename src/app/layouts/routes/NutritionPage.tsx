import { Link } from 'react-router-dom';

const NutritionPage = () => {
  // Mock nutrition data
  const nutritionTips = [
    {
      id: '1',
      title: 'Les protéines après l\'entraînement',
      content: 'Consommer 20-30g de protéines dans les 30 minutes suivant votre entraînement aide à la récupération musculaire.',
      category: 'Récupération',
      image: '/placeholder-nutrition1.jpg',
      author: 'Dr. Amira Ben Salah',
      date: '10 mai 2026'
    },
    {
      id: '2',
      title: 'Hydratation optimale pour les athlètes',
      content: 'Buvez 500ml d\'eau 2 heures avant l\'entraînement, puis 200-300ml toutes les 20 minutes pendant l\'effort.',
      category: 'Hydratation',
      image: '/placeholder-nutrition2.jpg',
      author: 'Coach Karim Jaziri',
      date: '08 mai 2026'
    },
    {
      id: '3',
      title: 'Glucides complexes pour l\'endurance',
      content: 'Privilégiez les glucides complets (riz complet, quinoa, patate douce) pour une énergie durable lors des entraînements longs.',
      category: 'Énergie',
      image: '/placeholder-nutrition3.jpg',
      author: 'Dr. Amira Ben Salah',
      date: '05 mai 2026'
    }
  ];

  const nutritionists = [
    {
      id: '1',
      name: 'Dr. Amira Ben Salah',
      specialty: ['Nutrition sportive', 'Perte de poids', 'Prise de muscle'],
      rating: 4.9,
      reviewCount: 34,
      photo: '/placeholder-nutritionist1.jpg',
      location: 'Tunis, Tunisie'
    },
    {
      id: '2',
      name: 'Slim Cherif',
      specialty: ['Nutrition pour l\'endurance', 'Alimentation végétarienne sportive'],
      rating: 4.7,
      reviewCount: 28,
      photo: '/placeholder-nutritionist2.jpg',
      location: 'Sousse, Tunisie'
    },
    {
      id: '3',
      name: 'Leila Ben Youssef',
      specialty: ['Nutrition pour les femmes', 'Alimentation pré/post natale'],
      rating: 4.8,
      reviewCount: 42,
      photo: '/placeholder-nutritionist3.jpg',
      location: 'Sfax, Tunisie'
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Nutrition & Bien-être
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Découvrez des conseils nutritionnels adaptés à votre pratique sportive
          </p>
        </div>

        {/* Nutrition Tips Section */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Conseils nutritionnels
          </h2>
          <div className="space-y-6">
            {nutritionTips.map(tip => (
              <div key={tip.id} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="w-full md:w-48 h-32 md:h-auto">
                    <img 
                      src={tip.image} 
                      alt={tip.title} 
                      className="w-full h-full object-cover"
                    >
                    </img>
                  </div>
                  {/* Content */}
                  <div className="p-4 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {tip.title}
                      </h3>
                      <span className={`px-2 py-0.5 text-xs font-medium 
                        bg-${tip.category === 'Récupération' ? 'green-100' : 
                          tip.category === 'Hydratation' ? 'blue-100' : 
                          tip.category === 'Énergie' ? 'yellow-100' : 'gray-100'}
                        text-${tip.category === 'Récupération' ? 'green-800' : 
                          tip.category === 'Hydratation' ? 'blue-800' : 
                          tip.category === 'Énergie' ? 'yellow-800' : 'gray-800'}
                        dark:bg-${tip.category === 'Récupération' ? 'green-900/20' : 
                          tip.category === 'Hydratation' ? 'blue-900/20' : 
                          tip.category === 'Énergie' ? 'yellow-900/20' : 'gray-900/20'}
                        dark:text-${tip.category === 'Récupération' ? 'green-200' : 
                          tip.category === 'Hydratation' ? 'blue-200' : 
                          tip.category === 'Énergie' ? 'yellow-200' : 'gray-200'}
                        rounded`}
                      >
                        {tip.category}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {tip.content}
                    </p>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                        </svg>
                        <span>{tip.author}</span>
                      </div>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-400">{tip.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nutritionists Directory Section */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Trouvez un nutritionniste sportif
          </h2>
          <div className="space-y-4">
            {nutritionists.map(nutritionist => (
              <Link
                key={nutritionist.id}
                to={`/nutritionist/${nutritionist.id}`}
                className="block bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="w-full md:w-48 h-32 md:h-auto">
                    <img 
                      src={nutritionist.photo} 
                      alt={nutritionist.name} 
                      className="w-full h-full object-cover"
                    >
                    </img>
                  </div>
                  {/* Content */}
                  <div className="p-4 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {nutritionist.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.874a1 1 0 00-1.175 0l-2.88 1.874c-.784-.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.784-.57-.38-1.24.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/>
                        </svg>
                        <span>{nutritionist.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      {nutritionist.specialty.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')}
                    </p>
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                        </svg>
                        <span>{nutritionist.reviewCount} avis</span>
                      </div>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-400">{nutritionist.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-8 bg-primary/5 dark:bg-primary/10 rounded-lg">
          <h3 className="text-xl font-semibold text-primary dark:text-primary-dark mb-4">
            Besoin d'un plan nutritionnel personnalisé ?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Consultez l'un de nos nutritionnistes sportifs partenaires pour obtenir un plan adapté à vos objectifs.
          </p>
          <Link 
            to="/discovery" 
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
          >
            Trouver un nutritionniste près de chez vous
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NutritionPage;