import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

const GymProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  
  // Mock gym data - in a real app, this would come from API based on id
  const mockGym = {
    id: '1',
    name: 'FitZone Tunis',
    description: 'Une salle de sport moderne équipée des dernières technologies pour tous vos besoins fitness.',
    type: ['gym', 'crossfit', 'bodybuilding'],
    address: 'Avenue de la Liberté, Tunis 1002',
    coordinates: { lat: 36.8065, lng: 10.1815 },
    photos: [
      '/placeholder-gym1.jpg',
      '/placeholder-gym2.jpg',
      '/placeholder-gym3.jpg'
    ],
    openingHours: {
      monday: '06:00 - 22:00',
      tuesday: '06:00 - 22:00',
      wednesday: '06:00 - 22:00',
      thursday: '06:00 - 22:00',
      friday: '06:00 - 22:00',
      saturday: '08:00 - 20:00',
      sunday: '09:00 - 14:00'
    },
    rating: 4.7,
    reviewCount: 124,
    coaches: [
      {
        id: '1',
        name: 'Ahmed Ben Ali',
        specialty: ['Musculation', 'CrossFit'],
        photo: '/placeholder-coach1.jpg',
        rating: 4.9
      },
      {
        id: '2',
        name: 'Slim Cherif',
        specialty: ['Yoga', 'Pilates'],
        photo: '/placeholder-coach2.jpg',
        rating: 4.8
      }
    ],
    classes: [
      {
        id: '1',
        name: 'HIIT Intensif',
        category: 'HIIT',
        coach: 'Ahmed Ben Ali',
        time: '08:00',
        duration: 45,
        spotsAvailable: 8,
        spotsTotal: 15
      },
      {
        id: '2',
        name: 'Yoga Flow',
        category: 'Yoga',
        coach: 'Slim Cherif',
        time: '10:30',
        duration: 60,
        spotsAvailable: 12,
        spotsTotal: 20
      },
      {
        id: '3',
        name: 'Musculation Avancée',
        category: 'Strength',
        coach: 'Ahmed Ben Ali',
        time: '17:00',
        duration: 60,
        spotsAvailable: 5,
        spotsTotal: 12
      }
    ]
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            to="/gyms" 
            className="flex items-center space-x-2 text-sm text-primary hover:text-primary-dark transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Retour à la liste
          </Link>
        </div>

        {/* Gym Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden mb-8">
          <div className="relative h-48">
            <img 
              src={mockGym.photos[0]} 
              alt={mockGym.name} 
              className="w-full h-full object-cover"
            >
            </img>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
              <h1 className="text-2xl font-bold text-white">
                {mockGym.name}
              </h1>
              <div className="flex items-center space-x-2 text-white/90 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.874a1 1 0 00-1.175 0l-2.88 1.874c-.784-.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.784-.57-.38-1.24.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/>
                </svg>
                <span>{mockGym.rating}</span>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-primary text-2xl font-bold">{mockGym.reviewCount}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">avis</div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-primary text-2xl font-bold">
                  {Object.keys(mockGym.openingHours).filter(day => 
                    mockGym.openingHours[day as keyof typeof mockGym.openingHours] !== 'Fermé'
                  ).length} jours/semaine
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">ouverts</div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-primary text-2xl font-bold">{mockGym.type.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">activités</div>
              </div>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-4">
              {mockGym.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {mockGym.type.map((type, index) => (
                <span key={index} className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </span>
              ))}
            </div>
            
             <div className="mt-6">
               <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                 Horaires d'ouverture
               </h3>
               <div className="space-y-2 text-sm">
                 {Object.entries(mockGym.openingHours).map(([day, hours]) => (
                   <div key={day} className="flex justify-between">
                     <span className="font-medium">{day.charAt(0).toUpperCase() + day.slice(1)}:</span>
                     <span>{hours}</span>
                   </div>
                 ))}
               </div>
             </div>
           </div>
         </div>

        {/* Tabs for Photos, Classes, Coaches */}
        <div className="space-y-8">
          <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
            <button 
              className="px-4 py-2 text-sm font-medium 
              border-b-2 border-primary text-primary 
              hover:bg-primary/10 dark:hover:bg-primary/20"
            >
              Photos
            </button>
            <button 
              className="px-4 py-2 text-sm font-medium 
              text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
              hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cours collectifs
            </button>
            <button 
              className="px-4 py-2 text-sm font-medium 
              text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
              hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Coachs
            </button>
          </div>
          
          {/* Photos Tab Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockGym.photos.map((photo, index) => (
              <div key={index} className="aspect-w-4 aspect-h-3 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                <img 
                  src={photo} 
                  alt={`${mockGym.name} ${index + 1}`} 
                  className="w-full h-full object-cover"
                >
                </img>
              </div>
            ))}
          </div>
          
          {/* Classes Tab Content (hidden by default) */}
          <div className="hidden">
            <div className="space-y-4">
              {mockGym.classes.map(cls => (
                <div key={cls.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">{cls.name}</h4>
                    <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-300 mt-1">
                      <span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                        </svg>
                        {cls.time}
                      </span>
                      <span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                        </svg>
                        {cls.duration} min
                      </span>
                      <span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                        </svg>
                        {cls.coach}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium 
                      ${cls.spotsAvailable > cls.spotsTotal * 0.5 ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                        cls.spotsAvailable > 0 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200' : 
                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'}
                    `}>
                      {cls.spotsAvailable}/{cls.spotsTotal} places
                    </span>
                    <button 
                      className="px-3 py-1 text-xs font-medium bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                    >
                      Réserver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Coaches Tab Content (hidden by default) */}
          <div className="hidden">
            <div className="space-y-4">
              {mockGym.coaches.map(coach => (
                <div key={coach.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4">
                  <div className="w-16 h-16">
                    <img 
                      src={coach.photo} 
                      alt={coach.name} 
                      className="w-full h-full object-cover rounded-full border-2 border-gray-200 dark:border-gray-700"
                    >
                    </img>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">{coach.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {coach.specialty.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')}
                    </p>
                    <div className="flex items-center space-x-2 text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.874a1 1 0 00-1.175 0l-2.88 1.874c-.784-.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.784-.57-.38-1.24.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z"/>
                      </svg>
                      <span>{coach.rating}</span>
                    </div>
                  </div>
                  <Link 
                    to={`/coach/${coach.id}`} 
                    className="px-3 py-1 text-xs font-medium bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                  >
                    Voir le profil
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-10 p-6 bg-primary/5 dark:bg-primary/10 rounded-lg text-center">
          <h3 className="text-xl font-semibold text-primary dark:text-primary-dark mb-4">
            Prêt à rejoindre {mockGym.name} ?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Inscrivez-vous dès aujourd'hui et profitez d'une semaine d'essai gratuite !
          </p>
          <Link 
            to="/register/onboarding" 
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
          >
            Commencer l'inscription
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GymProfilePage;