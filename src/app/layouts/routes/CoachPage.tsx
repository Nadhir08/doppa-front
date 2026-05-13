import { Link } from 'react-router-dom';

const CoachPage = () => {
  // Mock coach data
  const coach = {
    id: '1',
    name: 'Ahmed Ben Ali',
    photo: '/placeholder-coach1.jpg',
    bio: 'Coach certifié en musculation et CrossFit avec plus de 8 ans d\'expérience. Spécialisé dans la prise de muscle, la perte de poids et la préparation aux compétitions.',
    specialties: ['Musculation', 'CrossFit', 'HIIT', 'Préparation physique'],
    rating: 4.9,
    reviewCount: 67,
    location: 'FitZone Tunis',
    programs: [
      {
        id: '1',
        name: 'Transformation 12 semaines',
        description: 'Programme complet pour transformer votre corps en 12 semaines avec entraînement et nutrition.',
        duration: '12 semaines',
        sessionsPerWeek: 4,
        price: '199 DT'
      },
      {
        id: '2',
        name: 'Force & Puissance',
        description: 'Programme axé sur le développement de la force maximale et de la puissance explosive.',
        duration: '8 semaines',
        sessionsPerWeek: 3,
        price: '149 DT'
      }
    ],
    upcomingSessions: [
      { id: '1', date: '14 mai', time: '10:00', type: 'Séance personnalisée' },
      { id: '2', date: '16 mai', time: '16:30', type: 'Séance de groupe' },
      { id: '3', date: '18 mai', time: '09:00', type: 'Suivi de progression' }
    ],
    clientResults: [
      {
        name: 'Slim Cherif',
        result: '-12 kg de perte de poids en 3 mois',
        period: 'Janvier - Mars 2026',
        photo: '/placeholder-client1.jpg'
      },
      {
        name: 'Leila Ben Youssef',
        result: '+15 kg de muscle gained en 4 mois',
        period: 'Février - Juin 2026',
        photo: '/placeholder-client2.jpg'
      }
    ]
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Mon coach
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Connectez-vous avec votre coach personnel pour un suivi personnalisé
          </p>
        </div>

        {/* Coach Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="p-6">
            <div className="flex flex-col md:flex-row items-center space-x-6">
              {/* Left side: Photo */}
              <div className="w-full md:w-48">
                <div className="aspect-w-1 aspect-h-1 w-full rounded-full overflow-hidden shadow-inner">
                  <img 
                    src={coach.photo} 
                    alt={coach.name} 
                    className="w-full h-full object-cover"
                  >
                  </img>
                </div>
              </div>
              {/* Right side: Info */}
              <div className="w-full md:w-48 space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {coach.name}
                </h2>
                <div className="flex items-center space-x-2 text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.874a1 1 0 00-1.175 0l-2.88 1.874c-.784-.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.784-.57-.38-1.24.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/>
                  </svg>
                  <span>{coach.rating}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  {coach.bio}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {coach.specialties.map((specialty, index) => (
                    <span key={index} className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                      {specialty}
                    </span>
                  ))}
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                    </svg>
                    <span>{coach.location}</span>
                  </div>
                  <Link 
                    to="/notifications" 
                    className="px-3 py-1 text-xs font-medium bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                  >
                    Envoyer un message
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Programs */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Mes programmes d'entraînement
          </h2>
          <div className="space-y-4">
            {coach.programs.map(program => (
              <div key={program.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {program.name}
                  </h3>
                  <span className={`px-2 py-0.5 text-xs font-medium 
                    bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200 rounded`}
                  >
                    {program.price}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  {program.description}
                </p>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                    </svg>
                    <span>{program.duration}</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-400">{program.sessionsPerWeek} séances/semaine</span>
                </div>
                <Link 
                  to="#" 
                  className="mt-2 block w-full text-xs text-primary bg-primary/10 rounded hover:bg-primary/20 transition-colors text-center"
                >
                  S'inscrire au programme
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Prochaines séances
          </h2>
          <div className="space-y-4">
            {coach.upcomingSessions.map(session => (
              <div key={session.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex justify-between items-start shadow hover:shadow-md transition-shadow">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{session.type}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    {session.date} à {session.time}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="px-3 py-1 text-xs font-medium bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                  >
                    Commencer
                  </button>
                  <button
                    className="ml-2 px-3 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    Reporter
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Results */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Résultats de mes clients
          </h2>
          <div className="space-y-4">
            {coach.clientResults.map((result, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow">
                <div className="flex-shrink-0">
                  <div className="aspect-w-1 aspect-h-1 w-16 h-16 rounded-full overflow-hidden">
                    <img 
                      src={result.photo} 
                      alt={result.name} 
                      className="w-full h-full object-cover"
                    >
                    </img>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{result.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-300 mb-2">
                    {result.result}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-300">
                    {result.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-8 bg-primary/5 dark:bg-primary/10 rounded-lg">
          <h3 className="text-xl font-semibold text-primary dark:text-primary-dark mb-4">
            Vous voulez des résultats comme eux ?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Commencez votre transformation avec un coach personnel dès aujourd'hui.
          </p>
          <Link 
            to="/" 
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
          >
            Retour au tableau de bord
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CoachPage;