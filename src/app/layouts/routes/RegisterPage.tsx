import { useState } from 'react';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    // Mock API call
    setTimeout(() => {
      if (email && password && phone) {
        setSuccess('Compte créé avec succès ! Redirection vers l\'onboarding...');
        // In a real app, we'd redirect to onboarding
        setTimeout(() => {
          // window.location.href = '/register/onboarding';
        }, 1500);
      } else {
        setError('Veuillez remplir tous les champs');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900 dark:text-gray-100">
            Créez votre compte Doppa
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
            Rejoignez la communauté fitness leader en Tunisie
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            required
            className="block w-full rounded-md border-0 px-3.5 py-2.5 text-gray-900 dark:text-gray-100 shadow-sm ring-1 border-inset bg-white dark:bg-gray-800 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:ring-inset sm:text-sm sm:leading-6"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          
          <input
            type="password"
            name="password"
            id="password"
            autoComplete="new-password"
            required
            className="block w-full rounded-md border-0 px-3.5 py-2.5 text-gray-900 dark:text-gray-100 shadow-sm ring-1 border-inset bg-white dark:bg-gray-800 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:ring-inset sm:text-sm sm:leading-6"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <input
            type="tel"
            name="phone"
            id="phone"
            autoComplete="tel"
            required
            className="block w-full rounded-md border-0 px-3.5 py-2.5 text-gray-900 dark:text-gray-100 shadow-sm ring-1 border-inset bg-white dark:bg-gray-800 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:ring-inset sm:text-sm sm:leading-6"
            placeholder="Numéro de téléphone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-4 py-3 rounded-md text-sm">
              {success}
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md border border-transparent px-4 py-2 bg-primary text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Création...' : "S'inscrire"}
            </button>
            
            <Link 
              to="/login" 
              className="flex w-full justify-center rounded-md border border-gray-300 px-4 py-2 bg-white dark:bg-gray-800 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2"
            >
              Déjà un compte ? Connectez-vous
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;