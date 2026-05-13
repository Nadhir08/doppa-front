import { Link } from 'react-router-dom';

const MembershipPage = () => {
  // Mock membership data
  const membership = {
    id: '1',
    gymName: 'FitZone Tunis',
    gymLogo: '/placeholder-gym1.jpg',
    planName: 'Premium Plus',
    status: 'active' as const, // active, expired, pending
    startDate: '15 janvier 2024',
    renewalDate: '15 janvier 2027',
    memberId: 'DOP-789456',
    linkedGyms: [
      { id: '1', name: 'FitZone Tunis', logo: '/placeholder-gym1.jpg' },
      { id: '2', name: 'Power Gym', logo: '/placeholder-gym2.jpg' }
    ],
    subscriptionHistory: [
      { date: '15 janvier 2024', plan: 'Premium Plus', amount: '79 DT', status: 'payé' },
      { date: '15 janvier 2025', plan: 'Premium Plus', amount: '79 DT', status: 'payé' },
      { date: '15 janvier 2026', plan: 'Premium Plus', amount: '79 DT', status: 'payé' }
    ]
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Mon abonnement
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Gérez votre abonnement et consultez votre historique
          </p>
        </div>

        {/* Membership Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="flex flex-col md:flex-row items-start p-6">
            {/* Left side: Gym info */}
            <div className="w-full md:w-48 mb-4 md:mb-0">
              <img 
                src={membership.gymLogo} 
                alt={membership.gymName} 
                className="w-full h-32 object-cover rounded-t-lg"
              >
              </img>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {membership.gymName}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  Abonnement : {membership.planName}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <div className={`h-3 w-3 
                    ${membership.status === 'active' ? 'bg-green-500' : 
                      membership.status === 'expired' ? 'bg-red-500' : 'bg-yellow-500'}
                    rounded-full`}
                  ></div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {membership.status === 'active' ? 'Actif' : 
                      membership.status === 'expired' ? 'Expiré' : 'En attente'}
                  </span>
                </div>
              </div>
            </div>
            {/* Right side: Details */}
            <div className="w-full md:w-48 md:ml-6 p-6 space-y-4">
              <div className="flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                </svg>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  ID membre : {membership.memberId}
                </span>
              </div>
              <div className="flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h3m8 9V7m-8 9h3m-13 0H6a2 2 0 01-2-2V7a2 2 0 012-2h3l5 5 5-5h3a2 2 0 012 2v9a2 2 0 01-2 2h-1z" />
                </svg>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Date de début : {membership.startDate}
                </span>
              </div>
              <div className="flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                </svg>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Prochaine renouvellement : {membership.renewalDate}
                </span>
              </div>
              <div className="mt-4">
                <Link 
                  to="#" 
                  className="w-full flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
                >
                  Renouveler maintenant
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Gyms */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Salles de sport liées
          </h2>
          <div className="space-y-4">
            {membership.linkedGyms.map((gym, index) => (
              <div key={gym.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow">
                <div className="flex-shrink-0">
                  <img 
                    src={gym.logo} 
                    alt={gym.name} 
                    className="h-12 w-12 object-cover rounded-full"
                  >
                  </img>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{gym.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    Accès inclus dans votre abonnement
                  </p>
                </div>
                {index === membership.linkedGyms.length - 1 ? null : (
                  <div className="flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Subscription History */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Historique des abonnements
          </h2>
          <div className="space-y-4">
            {membership.subscriptionHistory.map((sub, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 flex justify-between items-start shadow">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{sub.plan}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    {sub.date} • {sub.amount}
                  </p>
                </div>
                <span className={`px-2 py-0.5 text-xs font-medium 
                  ${sub.status === 'payé' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                    sub.status === 'en attente' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200' : 
                    'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'}
                `}>
                  {sub.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-8 bg-primary/5 dark:bg-primary/10 rounded-lg">
          <h3 className="text-xl font-semibold text-primary dark:text-primary-dark mb-4">
            Des questions sur votre abonnement ?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Contactez notre service client pour toute assistance concernant votre abonnement.
          </p>
          <Link 
            to="/settings" 
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
          >
            Contacter le support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MembershipPage;