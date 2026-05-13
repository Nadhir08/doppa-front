import { useState } from 'react';
import { Link } from 'react-router-dom';

const NotificationsPage = () => {
  const [tab, setTab] = useState<'all' | 'classes' | 'checkins' | 'achievements' | 'announcements' | 'coach' | 'membership'>('all');
  
  // Mock notifications data
  const notifications = [
    {
      id: '1',
      type: 'class',
      title: 'Rappel : HIIT Intensif dans 1 heure',
      content: 'Votre cours HIIT Intensif commence dans 1 heure à 18:00 à FitZone Tunis.',
      time: 'Il y a 2 heures',
      read: false,
      icon: 'dumbbell',
      color: 'blue'
    },
    {
      id: '2',
      type: 'checkin',
      title: 'Enregistrement réussi',
      content: 'Vous avez été enregistré avec succès à FitZone Tunis à 08:15.',
      time: 'Aujourd\'hui',
      read: true,
      icon: 'check-in',
      color: 'green'
    },
    {
      id: '3',
      type: 'achievement',
      title: 'Nouveau record ! 🏆',
      content: 'Félicitations ! Vous avez établi un nouveau record au Squat avec 120kg.',
      time: 'Hier',
      read: false,
      icon: 'trophy',
      color: 'yellow'
    },
    {
      id: '4',
      type: 'announcement',
      title: 'Nouveaux cours de yoga disponibles',
      content: 'Des nouveaux cours de yoga débutant sont maintenant disponibles tous les mardis et jeudis à 19:00.',
      time: 'Il y a 3 jours',
      read: true,
      icon: 'bell',
      color: 'purple'
    },
    {
      id: '5',
      type: 'coach',
      title: 'Message de votre coach',
      content: 'Ahmed Ben Ali : Excellent travail aujourd\'hui ! Continuez comme ça pour atteindre vos objectifs.',
      time: 'Il y a 4 heures',
      read: false,
      icon: 'message',
      color: 'indigo'
    },
    {
      id: '6',
      type: 'membership',
      title: 'Rappel de renouvellement',
      content: 'Votre abonnement Premium Plus sera renouvelé dans 30 jours (15 janvier 2027).',
      time: 'Il y a 1 semaine',
      read: true,
      icon: 'credit-card',
      color: 'red'
    }
  ];

  // Filter notifications based on selected tab
  const filteredNotifications = notifications.filter(notif => {
    if (tab === 'all') return true;
    return notif.type === tab;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Notifications
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Gérez vos notifications et rappels
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
            <button
              onClick={() => setTab('all')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'all' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Toutes ({notifications.length})
            </button>
            <button
              onClick={() => setTab('classes')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'classes' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Cours ({notifications.filter(n => n.type === 'class').length})
            </button>
            <button
              onClick={() => setTab('checkins')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'checkins' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Enregistrements ({notifications.filter(n => n.type === 'checkin').length})
            </button>
            <button
              onClick={() => setTab('achievements')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'achievements' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Réalisations ({notifications.filter(n => n.type === 'achievement').length})
            </button>
            <button
              onClick={() => setTab('announcements')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'announcements' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Annonces ({notifications.filter(n => n.type === 'announcement').length})
            </button>
            <button
              onClick={() => setTab('coach')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'coach' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Coach ({notifications.filter(n => n.type === 'coach').length})
            </button>
            <button
              onClick={() => setTab('membership')}
              className={`px-4 py-2 text-sm font-medium 
                ${tab === 'membership' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}
                hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
            >
              Abonnement ({notifications.filter(n => n.type === 'membership').length})
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                Aucune notification pour cet onglet.
              </p>
            </div>
          ) : (
            <>
              {filteredNotifications.map(notif => (
                <div 
                  key={notif.id} 
                  className={`bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition-shadow 
                    ${notif.read ? '' : 'border-l-4 border-primary'}`}
                >
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 bg-${notif.color}-100 text-${notif.color}-800 dark:bg-${notif.color}-900/20 dark:text-${notif.color}-200 rounded-full flex items-center justify-center">
                      {/* Icon would go here based on notif.icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      {notif.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                      {notif.content}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {notif.time}
                    </p>
                  </div>
                  {!notif.read && (
                    <div className="flex-shrink-0">
                      <div className="h-3 w-3 bg-primary rounded-full"></div>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </div>

        {/* Mark as Read / Clear All */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={() => {
              // In a real app, we'd mark all as read
              alert('Toutes les notifications marquées comme lues');
            }}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            Tout marquer comme lu
          </button>
          <button
            onClick={() => {
              // In a real app, we'd clear notifications
              alert('Toutes les notifications supprimées');
            }}
            className="px-4 py-2 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 rounded-md hover:bg-red-100 dark:hover:bg-red-800/20"
          >
            Tout supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;