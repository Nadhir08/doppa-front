import { useState } from 'react';
import { Link } from 'react-router-dom';

const OnboardingWizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    profilePhoto: null,
    goal: '',
    experienceLevel: '',
    gymName: '',
    membershipCode: '',
    weight: '',
    height: '',
    targetWeight: ''
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we'd submit the data to the API
    alert('Onboarding completed! Redirecting to dashboard...');
    // window.location.href = '/dashboard';
  };

  const steps = [
    {
      title: 'Informations personnelles',
      description: 'Nom complet, date de naissance, genre et photo de profil',
      content: () => (
        <>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nom complet"
              className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              required
            />
            <input
              type="date"
              placeholder="Date de naissance"
              className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
              required
            />
            <select
              placeholder="Genre"
              className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value})}
              required
            >
              <option value="">Sélectionnez votre genre</option>
              <option value="male">Homme</option>
              <option value="female">Femme</option>
              <option value="other">Autre</option>
            </select>
            <div className="flex items-center space-x-3">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                id="profile-photo"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setFormData({...formData, profilePhoto: e.target.files[0]});
                  }
                }}
              />
              <label
                htmlFor="profile-photo"
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors text-sm"
              >
                Choisir une photo
              </label>
              {formData.profilePhoto && (
                <span className="text-xs text-green-600">Photo sélectionnée</span>
              )}
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Objectifs fitness',
      description: 'Choisissez votre objectif principal et votre niveau d\'expérience',
      content: () => (
        <>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Objectif principal</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Perte de poids',
                    'Prise de muscle',
                    'Endurance',
                    'Fitness général',
                    'CrossFit',
                    'Arts martiaux'].map((goal, index) => (
                  <label key={index} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-dark hover:border-primary hover:bg-primary/50 cursor-pointer transition-all">
                    <input
                      type="radio"
                      name="goal"
                      value={goal.toLowerCase().replace(/\s/g, '')}
                      checked={formData.goal === goal.toLowerCase().replace(/\s/g, '')}
                      onChange={(e) => setFormData({...formData, goal: e.target.value})}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">{goal}</span>
                  </label>
                  ))}
                </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Niveau d\'expérience</label>
              <div className="flex space-x-4">
                {[
                  {label: 'Débutant', value: 'beginner'},
                  {label: 'Intermédiaire', value: 'intermediate'},
                  {label: 'Avancé', value: 'advanced'}
                ].map(({label, value}) => (
                  <label key={value} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-dark hover:border-primary hover:bg-primary/50 cursor-pointer transition-all">
                    <input
                      type="radio"
                      name="experience"
                      value={value}
                      checked={formData.experienceLevel === value}
                      onChange={(e) => setFormData({...formData, experienceLevel: e.target.value})}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Lier une salle de sport',
      description: 'Recherchez et sélectionnez votre salle de sport, puis entrez votre code d\'adhésion',
      content: () => (
        <>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Rechercher une salle par nom ou localisation"
              className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.gymName}
              onChange={(e) => setFormData({...formData, gymName: e.target.value})}
            />
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md mt-2">
              <p className="text-sm text-gray-600 dark:text-gray-300">Aucune salle sélectionnée. Commencez à taper pour rechercher.</p>
            </div>
            <input
              type="text"
              placeholder="Code d\'adhésion (fourni par votre salle)"
              className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.membershipCode}
              onChange={(e) => setFormData({...formData, membershipCode: e.target.value})}
            />
            <div className="flex items-center space-x-3 mt-2">
              <button
                type="button"
                onClick={() => {
                  // In a real app, we'd clear the membership code and maybe show a success message
                  alert('Code d\'adhésion ignoré pour cette démonstration');
                  setFormData({...formData, membershipCode: ''});
                }}
                className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                Ignorer pour maintenant
              </button>
            </div>
          </div>
        </>
      )
    },
    {
      title: 'Statistiques corporelles (optionnel)',
      description: 'Entrez votre poids, taille actuelle et votre poids cible',
      content: () => (
        <>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Poids actuel (kg)</label>
                <input
                  type="number"
                  placeholder="Ex: 70"
                  className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Taille (cm)</label>
                <input
                  type="number"
                  placeholder="Ex: 175"
                  className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
                  value={formData.height}
                  onChange={(e) => setFormData({...formData, height: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Poids cible (kg - optionnel)</label>
              <input
                type="number"
                placeholder="Ex: 65"
                className="w-full px-4 py-2 border border-gray-300 rounded-dark focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.targetWeight}
                onChange={(e) => setFormData({...formData, targetWeight: e.target.value})}
              />
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Ces informations nous aideront à personnaliser votre expérience et à suivre vos progrès.
          </p>
        </>
      )
    }
  ];

  const currentStep = steps[step - 1];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Bienvenue sur Doppa !
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            personnalisons votre expérience en répondant à quelques questions.
          </p>
        </div>

        {/* Step Progress */}
        <div className="mb-6">
          <div className="flex space-x-4">
            {steps.map((s, index) => (
              <div key={index} className="flex-1 text-center relative">
                <div className={`h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full ${index < step - 1 && 'bg-primary'}`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>Étape {step} sur {steps.length}</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {currentStep.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {currentStep.description}
          </p>
          {currentStep.content()}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-between">
          {step > 1 && (
            <button
              onClick={handlePrev}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Précédent
            </button>
          )}
          {step < steps.length ? (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
            >
              {step === steps.length - 1 ? 'Presque fini' : 'Suivant'}
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
            >
              Commencer à utiliser Doppa
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;