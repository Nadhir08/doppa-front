import { Link } from 'react-router-dom';

const SettingsPage = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Paramètres
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Gérez votre compte, vos préférences et votre confidentialité
          </p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-8">
          {/* Account Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Compte
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Email</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">ahmed@example.com</p>
                  </div>
                  <Link 
                    to="/settings/email" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Modifier
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Téléphone</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">+216 12 345 678</p>
                  </div>
                  <Link 
                    to="/settings/phone" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Modifier
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Mot de passe</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Dernière modification : 01 mai 2026</p>
                  </div>
                  <Link 
                    to="/settings/password" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Modifier
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Comptes liés</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Google, Apple</p>
                  </div>
                  <Link 
                    to="/settings/linked-accounts" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Gérer
                  </Link>
                </div>
              </div>
              <div className="mt-4">
                <Link 
                  to="/settings/delete-account" 
                  className="w-full flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 rounded-md hover:bg-red-100 dark:hover:bg-red-800/20"
                >
                  Supprimer mon compte
                </Link>
              </div>
            </div>
          </div>

          {/* Privacy Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Confidentialité
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Visibilité du profil</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Visible par les membres uniquement</p>
                  </div>
                  <Link 
                    to="/settings/privacy" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Modifier
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Partage des données d'activité</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Activé (utilisé pour améliorer nos services)</p>
                  </div>
                  <Link 
                    to="/settings/data-sharing" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Modifier
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Notifications par email</h3>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={true}
                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications Preferences */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Préférences de notification
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Rappels de cours</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">1 heure avant</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={true}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Confirmations d'enregistrement</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Activé</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={true}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Réalisations débloquées</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Activé</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={true}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Annonces des salles</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Activé</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={true}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Messages des coachs</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Activé</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={false}
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Rappel de renouvellement</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">7 jours avant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Language & Appearance */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Langue & Apparence
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Langue</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Français</p>
                  </div>
                  <Link 
                    to="/settings/language" 
                    className="text-sm text-primary hover:text-primary-dark transition-colors"
                  >
                    Modifier
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Apparence</h3>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <input
                          type="radio"
                          name="appearance"
                          value="light"
                          checked={false}
                          className="hidden"
                        />
                        <input
                          type="radio"
                          name="appearance"
                          value="dark"
                          checked={true}
                          className="hidden"
                        />
                        <input
                          type="radio"
                          name="appearance"
                          value="system"
                          checked={false}
                          className="hidden"
                        />
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 rounded border-2 border-gray-300">
                            <div className="h-2 w-2 bg-white"></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Claire</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 rounded border-2 border-gray-300">
                            <div className="h-2 w-2 bg-gray-800"></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Sombre</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 rounded border-2 border-gray-300">
                            <div className="h-2 w-2 bg-gray-600"></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Système</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;