import { useState } from 'react';
import { Link } from 'react-router-dom';

const CheckinPage = () => {
  const [step, setStep] = useState(1);
  const [checkinMethod, setCheckinMethod] = useState<'qr' | 'manual' | null>(null);
  const [pin, setPin] = useState('');
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [checkinSuccess, setCheckinSuccess] = useState<boolean | null>(null);
  const [gymName, setGymName] = useState('');

  const handleCheckinMethod = (method: 'qr' | 'manual') => {
    setCheckinMethod(method);
  };

  const handleCheckin = () => {
    if (checkinMethod === 'qr') {
      // Simulate QR code scanning success
      setIsCheckingIn(true);
      setTimeout(() => {
        setCheckinSuccess(true);
        setGymName('FitZone Tunis');
        setIsCheckingIn(false);
      }, 1500);
    } else if (checkinMethod === 'manual') {
      // Simulate PIN verification
      if (pin === '1234') {
        setIsCheckingIn(true);
        setTimeout(() => {
          setCheckinSuccess(true);
          setGymName('Power Gym');
          setIsCheckingIn(false);
        }, 1500);
      } else {
        setIsCheckingIn(true);
        setTimeout(() => {
          setCheckinSuccess(false);
          setIsCheckingIn(false);
        }, 1500);
      }
    }
  };

  const handleReset = () => {
    setStep(1);
    setCheckinMethod(null);
    setPin('');
    setIsCheckingIn(false);
    setCheckinSuccess(null);
    setGymName('');
  };

  if (step === 1) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-bold text-gray-900 dark:text-gray-100">
              Enregistrement à la salle
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
              Enregistrez votre arrivée à votre salle de sport en quelques secondes
            </p>
          </div>
          <div className="space-y-6">
            <button
              onClick={() => handleCheckinMethod('qr')}
              className="w-full flex items-center space-x-3 justify-start px-6 py-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  QR Code
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  Scannez le QR code affiché à l'entrée de votre salle
                </p>
              </div>
            </button>
            
            <button
              onClick={() => handleCheckinMethod('manual')}
              className="w-full flex items-center space-x-3 justify-start px-6 py-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l3 0 0 3-3 0 0-3zM3 3h4v4H3V3zm0 8h4v4H3v-4zm8-8h4v4h-4V3zm0 8h4v4h-4v-4z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  Enregistrement manuel
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  Saisissez votre code PIN à 4 chiffres
                </p>
              </div>
            </button>
          </div>
          
          <div className="text-center mt-6">
            <Link 
              to="/" 
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
            >
              Retour au tableau de bord
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    if (checkinMethod === 'qr') {
      return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-md space-y-8">
            <div>
              <h2 className="mt-6 text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
                Scannez le QR code
              </h2>
              <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
                Présentez ce code à l'entrée de votre salle de sport
              </p>
            </div>
            <div className="space-y-6">
              <div className="relative">
                <div className="w-full h-60 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <div className="text-center">
                    <div className="absolute inset-0">
                      {/* QR Code would go here */}
                      <div className="h-10 w-10 bg-white dark:bg-gray-800 rounded-md mx-auto mb-2">
                        {/* Simplified QR representation */}
                        <div className="h-2 w-2 bg-black dark:bg-white mx-1"></div>
                        <div className="h-2 w-2 bg-black dark:bg-white mx-1"></div>
                        <div className="h-2 w-2 bg-black dark:bg-white mx-1"></div>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        AHMED123456789
                      </p>
                    </div>
                    <div className="h-10 w-10 bg-primary text-white rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center p-2">
                  Valide jusqu'à 09:30
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                Ce code est unique et expire dans 5 minutes pour des raisons de sécurité
              </p>
            </div>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Annuler
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                J'ai scanné
              </button>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <Link 
              to="/" 
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
            >
              Retour au tableau de bord
            </Link>
          </div>
        </div>
      );
    } else {
      // Manual PIN entry
      return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-md space-y-8">
            <div>
              <h2 className="mt-6 text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
                Saisissez votre code PIN
              </h2>
              <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
                Votre code PIN à 4 chiffres pour l'enregistrement manuel
              </p>
            </div>
            <div className="space-y-6">
              <input
                type="password"
                maxLength="4"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-3 text-2xl font-bold text-center letter-spacing-wide 
                  border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary
                  bg-white dark:bg-gray-800"
                placeholder="____"
                autoFocus
              />
              <p className="text-sm text-gray-500 dark:text-gray-300">
                Pin par défaut : 1234 (pour la démonstration)
              </p>
            </div>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Annuler
              </button>
              <button
                onClick={handleCheckin}
                disabled={isCheckingIn || pin.length < 4}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                {isCheckingIn ? 'Vérification...' : 'Valider'}
              </button>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <Link 
              to="/" 
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
            >
              Retour au tableau de bord
            </Link>
          </div>
        </div>
      );
    }
  }

  // Step 3: Check-in result
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 text-center">
        {checkinSuccess === null ? (
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary">
            {/* Loading spinner */}
          </div>
        ) : checkinSuccess === true ? (
          <>
            <div className="h-16 w-16 mx-auto mb-4 bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Enregistrement réussi !
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Vous êtes maintenant enregistré à {gymName}
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Nouvel enregistrement
              </button>
              <Link 
                to="/" 
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                Retour au tableau de bord
              </Link>
            </div>
          </> 
        ) : (
          <>
            <div className="h-16 w-16 mx-auto mb-4 bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Échec de l'enregistrement
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Le code PIN saisi est incorrect. Veuillez réessayer.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => {
                  setPin('');
                  setCheckinSuccess(null);
                }}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Réessayer
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                Retour au choix
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CheckinPage;