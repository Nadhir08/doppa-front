import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/10 to-white dark:from-primary/20 dark:to-gray-900 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-6">
            Doppa - Votre partenaire fitness en Tunisie
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Connectez-vous avec des salles de sport, des coachs et des activités 
            près de chez vous pour atteindre vos objectifs de santé et de bien-être.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/register" 
              className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
            >
              S'inscrire gratuitement
            </Link>
            <Link 
              to="/gyms" 
              className="px-6 py-3 border border-primary text-primary hover:bg-primary/50 rounded-md hover:text-primary-dark transition-colors font-medium"
            >
              Trouver une salle
            </Link>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-12">Comment ça fonctionne ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Enregistrement numérique</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Fini les cartes d'accès physiques. Scannez simplement le QR code 
                à l'entrée de votre salle de sport.
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Réservation de cours</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Découvrez et réservez des cours collectifs adaptés à vos objectifs 
                et à votre emploi du temps.
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-3">Suivi des performances</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Enregistrez vos entraînements, suivez vos records personnels 
                et visualisez votre progression.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-12">Trois étapes simples</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-1/3 text-center space-y-6">
              <div className="relative h-16 w-16 flex items-center justify-center">
                <div className="absolute -top-2 -left-2 bg-primary text-white rounded-full h-8 w-8 flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Inscrivez-vous</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Créez votre profil en quelques minutes avec vos informations 
                personnelles et vos objectifs fitness.
              </p>
            </div>
            
            <div className="w-1/3 text-center space-y-6">
              <div className="relative h-16 w-16 flex items-center justify-center">
                <div className="absolute -top-2 -left-2 bg-primary text-white rounded-full h-8 w-8 flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Trouvez votre salle</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Recherchez des salles de sport près de chez vous, consultez 
                leurs équipements et leurs tarifs.
              </p>
            </div>
            
            <div className="w-1/3 text-center space-y-6">
              <div className="relative h-16 w-16 flex items-center justify-center">
                <div className="absolute -top-2 -left-2 bg-primary text-white rounded-full h-8 w-8 flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Commencez à vous entraîner</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Enregistrez-vous à l'accès, réservez des cours et suivez 
                vos progrès depuis l'application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Gyms Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-12">Nos partenaires</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <img 
                src="/placeholder-gym1.jpg" 
                alt="FitZone Tunis" 
                className="h-24 w-full object-contain mb-3"
              />
              <p className="text-center text-sm font-medium text-gray-900 dark:text-gray-100">FitZone Tunis</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <img 
                src="/placeholder-gym2.jpg" 
                alt="Power Gym" 
                className="h-24 w-full object-contain mb-3"
              />
              <p className="text-center text-sm font-medium text-gray-900 dark:text-gray-100">Power Gym</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <img 
                src="/placeholder-gym3.jpg" 
                alt="Elite Fitness" 
                className="h-24 w-full object-contain mb-3"
              />
              <p className="text-center text-sm font-medium text-gray-900 dark:text-gray-100">Elite Fitness</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <img 
                src="/placeholder-gym4.jpg" 
                alt="CrossFit Carthage" 
                className="h-24 w-full object-contain mb-3"
              />
              <p className="text-center text-sm font-medium text-gray-900 dark:text-gray-100">CrossFit Carthage</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <img 
                src="/placeholder-gym5.jpg" 
                alt="Yoga Studio" 
                className="h-24 w-full object-contain mb-3"
              />
              <p className="text-center text-sm font-medium text-gray-900 dark:text-gray-100">Yoga Studio</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-12">Ce que disent nos membres</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <p className="italic text-gray-700 dark:text-gray-300 mb-4">
                "Doppa a complètement transformé ma routine d'entraînement. 
                Je peux maintenant facilement réserver des cours, suivre mes progrès 
                et rester motivé grâce à la communauté."
              </p>
              <div className="flex items-center space-x-3">
                <img 
                  src="/placeholder-user1.jpg" 
                  alt="Sarah Ben Ali" 
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Sarah Ben Ali</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Membre depuis 6 mois</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <p className="italic text-gray-700 dark:text-gray-300 mb-4">
                "La fonction d'enregistrement numérique est incroyable. 
                Plus besoin de chercher ma carte d'accès - tout est sur mon téléphone!"
              </p>
              <div className="flex items-center space-x-3">
                <img 
                  src="/placeholder-user2.jpg" 
                  alt="Mohamed Cherif" 
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Mohamed Cherif</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Membre depuis 3 mois</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-gray-900 text-gray-300 dark:text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Doppa</h3>
              <p className="mb-4">L'application leader du fitness en Tunisie et en Afrique du Nord.</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14h8l4-8H4l4 8z" />
                  </svg>
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 11.5a8.38 8.38 0 01-.9 5.8 8.218 8.218 0 01-7.6 4.7 8.28 8.28 0 01-3.8 0 8.28 8.28 0 01-7.6-4.7 8.218 8.218 0 01-7.6-4.7 8.38 8.38 0 01-.9-5.8 8.38 8.38 0 018.3 0v.01z" />
                  </svg>
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-3.3 0-6 2.7-6 6v2a2 2 0 002 2h2v-1.5a4 4 0 014-3.997V14a2 2 0 002 2h2v-2a4 4 0 00-4-4v-.01zM12 14a2 2 0 100-4 2 2 0 000 4z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liens rapides</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carrières</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Aide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ressources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Guide fitness</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Plans d'entraînement</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Conseils nutrition</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vidéos exercices</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Applications</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-3.3 0-6 2.7-6 6v2a2 2 0 002 2h2v-1.5a4 4 0 014-3.997V14a2 2 0 002 2h2v-2a4 4 0 00-4-4v-.01zM12 14a2 2 0 100-4 2 2 0 000 4z" />
                  </svg>
                  <span>Web App</span>
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  <span>Mobile App</span>
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-700 dark:border-gray-600 text-center text-sm">
            &copy; 2025 Doppa. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;