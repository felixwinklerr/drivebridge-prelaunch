import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Car, 
  GraduationCap, 
  Star, 
  Users,
  Shield,
  Zap,
  MapPin,
  Euro,
  TrendingUp
} from 'lucide-react';
import { submitPreLaunchSignup, type PreLaunchFormData } from '../lib/webhook';

// Animated Background Component
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Subtle animated circles */}
    <motion.div 
      className="absolute top-1/4 left-1/6 w-32 h-32 bg-blue-100 rounded-full opacity-20"
      animate={{ 
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    />
    <motion.div 
      className="absolute top-3/4 right-1/6 w-24 h-24 bg-orange-100 rounded-full opacity-20"
      animate={{ 
        scale: [1.2, 1, 1.2],
        rotate: [360, 180, 0]
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
    />
    <motion.div 
      className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-green-100 rounded-full opacity-20"
      animate={{ 
        y: [0, -20, 0],
        x: [0, 10, 0]
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

// Hero Section
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-100/20 via-transparent to-orange-100/20"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
    
    <AnimatedBackground />
    
    {/* Content */}
    <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Pre-Launch Badge */}
        <motion.div
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-orange-500/10 backdrop-blur-sm border border-blue-300/50 rounded-full px-6 py-3 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          <motion.span 
            className="text-blue-600 text-lg font-semibold"
            animate={{ 
              textShadow: [
                '0 0 0px rgba(59, 130, 246, 0)',
                '0 0 8px rgba(59, 130, 246, 0.3)',
                '0 0 0px rgba(59, 130, 246, 0)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🚀 Bald verfügbar
          </motion.span>
          <span className="text-gray-600 text-sm">•</span>
          <span className="text-gray-600 text-sm">Jetzt vorregistrieren</span>
        </motion.div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-orange-500 to-blue-600 bg-clip-text text-transparent leading-tight">
          DriveBridge
        </h1>
        
        <motion.h2 
          className="text-2xl sm:text-3xl md:text-4xl font-light mb-8 text-gray-700 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Die Brücke zwischen Fahrschulen & Autohäusern
        </motion.h2>

        <motion.p
          className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          Passives Einkommen für Fahrschulen. Qualifizierte Leads für Autohäuser. 
          <span className="text-blue-600 font-semibold"> Alles automatisiert.</span>
        </motion.p>

        {/* Key Benefits */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-200/50">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-700">DSGVO-konform</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-orange-200/50">
            <Shield className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Automatisiert</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-green-200/50">
            <TrendingUp className="h-5 w-5 text-orange-600" />
            <span className="text-sm font-medium text-gray-700">Transparente Provisionen</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Launch Info */}
      <motion.p
        className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
      >
        <span className="text-blue-600 font-semibold">🌱 Launch Ende 2025</span> • 
        Jetzt vorregistrieren für Early Access & exklusive Konditionen
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          animate={{ 
            boxShadow: [
              '0 4px 20px rgba(59, 130, 246, 0.2)',
              '0 8px 30px rgba(59, 130, 246, 0.3)',
              '0 4px 20px rgba(59, 130, 246, 0.2)'
            ]
          }}
          transition={{ 
            boxShadow: { duration: 3, repeat: Infinity },
            scale: { duration: 0.2 }
          }}
        >
          <button 
            className="btn-primary text-lg"
            onClick={() => document.getElementById('signup-form')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <GraduationCap className="h-6 w-6 mr-3" />
            Als Fahrschule vorregistrieren
          </button>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          animate={{ 
            borderColor: [
              'rgba(59, 130, 246, 0.3)',
              'rgba(59, 130, 246, 0.5)',
              'rgba(59, 130, 246, 0.3)'
            ]
          }}
          transition={{ 
            borderColor: { duration: 4, repeat: Infinity },
            scale: { duration: 0.2 }
          }}
        >
          <button 
            className="btn-outline text-lg"
            onClick={() => document.getElementById('signup-form')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Car className="h-6 w-6 mr-3" />
            Als Autohaus vorregistrieren
          </button>
        </motion.div>
      </motion.div>

      {/* Social Proof */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-500">
          <span className="flex items-center">
            <span className="text-blue-600 font-semibold">150+</span>
            <span className="ml-1">interessierte Unternehmen</span>
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center">
            <MapPin className="h-4 w-4 text-orange-600 mr-1" />
            <span className="text-gray-600">Deutschland</span>
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="text-gray-400 italic">Early Access Community</span>
        </div>
      </motion.div>
    </div>
    
    {/* Scroll Indicator */}
    <motion.div
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
        <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
      </div>
    </motion.div>
  </section>
);

// Value Proposition Section
const ValuePropSection = () => {
  const benefits = [
    {
      icon: <Euro className="h-8 w-8" />,
      title: "Passives Einkommen",
      description: "Fahrschulen verdienen 2% Provision pro vermitteltem Fahrzeug - ohne Mehraufwand",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Qualifizierte Leads",
      description: "Autohäuser erhalten geprüfte, kaufbereite Kunden direkt aus Fahrschulen",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Vollautomatisiert",
      description: "Intelligente Matching-Algorithmen verbinden die richtigen Partner automatisch",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "DSGVO-konform",
      description: "Höchste Datenschutz-Standards und transparente Abwicklung für alle Beteiligten",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Warum DriveBridge?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Eine Win-Win-Lösung, die zwei Branchen perfekt verbindet
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${benefit.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className={benefit.color}>
                  {benefit.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection = () => {
  const steps = [
    {
      step: "1",
      title: "Registrierung",
      description: "Fahrschulen und Autohäuser registrieren sich kostenlos auf der Plattform",
      icon: "📝"
    },
    {
      step: "2", 
      title: "Automatisches Matching",
      description: "Unser System verbindet automatisch passende Partner in der Region",
      icon: "🤝"
    },
    {
      step: "3",
      title: "Lead-Vermittlung",
      description: "Fahrschüler werden über QR-Codes zu passenden Autohäusern weitergeleitet",
      icon: "🔗"
    },
    {
      step: "4",
      title: "Provision & Erfolg",
      description: "Bei erfolgreichem Verkauf erhalten alle Beteiligten ihre transparente Provision",
      icon: "💰"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            So funktioniert's
          </h2>
          <p className="text-xl text-gray-600">
            In 4 einfachen Schritten zum Erfolg
          </p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex items-center mb-12 last:mb-0"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-orange-500 flex items-center justify-center text-white font-bold text-xl mr-8 ${index % 2 === 1 ? 'order-2 ml-8 mr-0' : ''}`}>
                {step.step}
              </div>
              <div className={`flex-1 ${index % 2 === 1 ? 'text-right' : ''}`}>
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{step.title}</h3>
                <p className="text-lg text-gray-600">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Signup Form Section
const SignupFormSection = () => {
  const [formData, setFormData] = useState<PreLaunchFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    type: 'fahrschule',
    location: '',
    interests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitPreLaunchSignup(formData);
      
      if (result.success) {
        console.log('DriveBridge pre-launch signup successful');
        setIsSubmitted(true);
      } else {
        setSubmitError(result.message);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError('Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="signup-form" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-12 shadow-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              className="text-6xl mb-6"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉
            </motion.div>
            
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Willkommen bei DriveBridge!
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              Vielen Dank für Ihre Registrierung! Sie gehören zu den ersten, die von DriveBridge erfahren, 
              und erhalten exklusive Early-Access-Konditionen.
            </p>
            
            <div className="bg-white rounded-xl p-6 mb-8 border border-green-200">
              <h3 className="text-xl font-semibold text-green-700 mb-2">Was passiert als nächstes?</h3>
              <ul className="text-left text-gray-600 space-y-2">
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                  Sie erhalten Updates zum Launch-Status
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                  Exklusive Early-Access-Einladung
                </li>
                <li className="flex items-center">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                  Spezielle Konditionen für Gründungsmitglieder
                </li>
              </ul>
            </div>
            
            <button 
              className="btn-primary"
              onClick={() => window.location.reload()}
            >
              Weitere Anmeldungen
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="signup-form" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Jetzt vorregistrieren
          </h2>
          <p className="text-xl text-gray-600">
            Sichern Sie sich Ihren Platz in der DriveBridge Community
          </p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-3xl p-8 md:p-12 shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Ihr Name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  E-Mail *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="ihre@email.de"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="+49 123 456789"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Unternehmen *
                </label>
                <input
                  type="text"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Name Ihres Unternehmens"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Unternehmenstyp *
                </label>
                <select
                  name="type"
                  required
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">Bitte wählen</option>
                  <option value="fahrschule">Fahrschule</option>
                  <option value="autohaus">Autohaus</option>
                  <option value="sonstiges">Sonstiges</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Standort *
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Stadt, Bundesland"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Besondere Interessen oder Fragen
              </label>
              <textarea
                name="interests"
                value={formData.interests}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Teilen Sie uns mit, was Sie besonders interessiert oder welche Fragen Sie haben..."
              />
            </div>

            {/* Submit */}
            <div className="text-center pt-6">
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
                >
                  {submitError}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary text-lg ${
                  isSubmitting 
                    ? 'opacity-75 cursor-not-allowed' 
                    : 'hover:scale-105 hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Wird gesendet...</span>
                  </span>
                ) : (
                  <>
                    <Star className="h-5 w-5 mr-2" />
                    Jetzt vorregistrieren
                  </>
                )}
              </button>
              
              <p className="text-sm text-gray-500 mt-4">
                Kein Spam, versprochen. Nur wichtige Updates zum Launch.
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Sie erhalten Early Access und spezielle Gründungskonditionen
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

// Main PreLaunch Component
const PreLaunchPage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <HeroSection />
      <ValuePropSection />
      <HowItWorksSection />
      <SignupFormSection />
    </div>
  );
};

export default PreLaunchPage;
