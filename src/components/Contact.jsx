import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Send, CheckCircle, MapPin, Phone, Clock, Shield, Zap, HeadphonesIcon, Sparkles, Award, Users } from 'lucide-react';
import { addSubmission } from '../utils/database';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [focusedField, setFocusedField] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Simulate network delay for better UX
    setTimeout(() => {
      try {
        // Save to local database
        const result = addSubmission(formData);
        
        if (result.success) {
          setStatus({
            type: 'success',
            message: 'Thank you! We\'ll be in touch soon. ✨',
          });
          
          setFormData({ name: '', email: '', message: '' });
        } else {
          throw new Error('Failed to save');
        }
      } catch (error) {
        setStatus({
          type: 'error',
          message: 'Something went wrong. Please try again.',
        });
      } finally {
        setIsSubmitting(false);
      }
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Get in touch via email',
      value: 'anasraheem@obrixlabs.com',
      link: 'mailto:anasraheem@obrixlabs.com',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Call / WhatsApp',
      description: 'Speak with our team',
      value: '+92 346 2440356',
      link: 'https://wa.me/923462440356',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      description: 'Our headquarters',
      value: 'H-8, Islamabad, Pakistan',
      link: 'https://maps.google.com/?q=H-8+Islamabad+Pakistan',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Fast Response',
      description: 'We typically reply within 24 hours',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and protected',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: HeadphonesIcon,
      title: 'Expert Support',
      description: 'Get help from healthcare tech experts',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Award,
      title: 'Beta Benefits',
      description: 'Early access to new features',
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 2 === 0 ? 'w-2 h-2' : 'w-1.5 h-1.5'} bg-gradient-to-br from-blue-400/40 to-cyan-400/40`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-20 right-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-[600px] h-[600px] bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl"
        animate={{
          scale: [1.3, 1, 1.3],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, delay: 2 }}
      />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Enhanced Section header */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-primary font-bold text-sm uppercase tracking-wider">
              Get in Touch
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Join the <span className="gradient-text">Beta Program</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Be among the first to experience the future of AI-powered healthcare.
            Request early access and transform your practice today.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            {/* Enhanced Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <motion.div 
                className="relative bg-white/90 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border border-white/60 overflow-hidden"
                whileHover={{ 
                  boxShadow: '0 30px 70px rgba(0, 123, 255, 0.2)'
                }}
              >
                {/* Animated corner decoration */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-bl-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 45, 0],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <Send className="w-6 h-6 text-primary" />
                      Request Access
                    </h3>
                    <p className="text-gray-600">Fill out the form below and we'll get back to you soon</p>
                  </div>

                  {/* Name field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 }}
                  >
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <motion.div className="relative">
                      <motion.input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all bg-white/80 backdrop-blur-sm"
                        placeholder="John Doe"
                        whileFocus={{ scale: 1.01 }}
                      />
                      {/* Focus indicator */}
                      <motion.div
                        className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-0 blur-sm -z-10"
                        animate={{ opacity: focusedField === 'name' ? 0.3 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Email field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                  >
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <motion.div className="relative">
                      <motion.input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all bg-white/80 backdrop-blur-sm"
                        placeholder="john@example.com"
                        whileFocus={{ scale: 1.01 }}
                      />
                      <motion.div
                        className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-0 blur-sm -z-10"
                        animate={{ opacity: focusedField === 'email' ? 0.3 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Message field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 }}
                  >
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                      Message / Beta Signup Reason *
                    </label>
                    <motion.div className="relative">
                      <motion.textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows="6"
                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all resize-none bg-white/80 backdrop-blur-sm"
                        placeholder="Tell us why you're interested in Sehatrix and how we can help transform your healthcare practice..."
                        whileFocus={{ scale: 1.01 }}
                      />
                      <motion.div
                        className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-0 blur-sm -z-10"
                        animate={{ opacity: focusedField === 'message' ? 0.3 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Status message */}
                  {status.message && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className={`flex items-center gap-3 p-5 rounded-2xl shadow-lg ${
                        status.type === 'success'
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 text-green-800'
                          : 'bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 text-red-800'
                      }`}
                    >
                      {status.type === 'success' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <CheckCircle className="w-6 h-6" />
                        </motion.div>
                      )}
                      <span className="font-semibold">{status.message}</span>
                    </motion.div>
                  )}

                  {/* Enhanced Submit button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-5 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-white font-bold rounded-2xl shadow-2xl overflow-hidden relative group disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundSize: '200% auto' }}
                    whileHover={!isSubmitting ? { 
                      scale: 1.02,
                      boxShadow: '0 25px 60px rgba(0, 123, 255, 0.4)'
                    } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    animate={{
                      backgroundPosition: ['0% center', '200% center'],
                    }}
                    transition={{
                      backgroundPosition: { duration: 3, repeat: Infinity, ease: "linear" }
                    }}
                  >
                    {/* Shine effect */}
                    {!isSubmitting && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                        initial={{ x: '-200%' }}
                        whileHover={{ x: '200%' }}
                        transition={{ duration: 0.8 }}
                      />
                    )}

                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <motion.div
                          className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <span className="text-lg">Sending...</span>
                      </div>
                    ) : (
                      <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                        <Send className="w-5 h-5" />
                        Request Early Access
                      </span>
                    )}
                  </motion.button>

                  {/* Trust badges */}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                    {['🔒 SSL Secured', '⚡ Instant Response', '✓ HIPAA Compliant'].map((badge, i) => (
                      <motion.div
                        key={i}
                        className="text-xs text-gray-600 font-semibold"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.8 + i * 0.1 }}
                      >
                        {badge}
                      </motion.div>
                    ))}
                  </div>
                </form>
              </motion.div>
            </motion.div>

            {/* Enhanced Contact Methods */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.link}
                  className="block group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="relative bg-white/90 backdrop-blur-2xl rounded-3xl p-8 shadow-xl border border-white/60 overflow-hidden">
                    {/* Hover gradient overlay */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${method.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    />

                    {/* Glow effect */}
                    <motion.div
                      className={`absolute -inset-1 bg-gradient-to-r ${method.gradient} rounded-3xl opacity-0 group-hover:opacity-25 blur-xl transition-opacity duration-500`}
                    />

                    <div className="relative flex items-center gap-6">
                      <motion.div
                        className={`w-20 h-20 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <method.icon className="w-10 h-10 text-white" strokeWidth={2} />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                          {method.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                        <p className={`font-bold bg-gradient-to-r ${method.gradient} bg-clip-text text-transparent`}>
                          {method.value}
                        </p>
                      </div>
                      <motion.div
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Enhanced Benefits Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40 overflow-hidden h-full">
                  {/* Gradient overlay */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />

                  {/* Glow */}
                  <motion.div
                    className={`absolute -inset-0.5 bg-gradient-to-r ${benefit.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}
                  />

                  <div className="relative">
                    <motion.div
                      className={`w-14 h-14 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <benefit.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">{benefit.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced CTA Banner */}
          <motion.div
            className="relative mt-20"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2 }}
          >
            <div className="relative bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-600 rounded-3xl p-12 overflow-hidden shadow-2xl">
              {/* Animated pattern */}
              <div className="absolute inset-0 opacity-10">
                <motion.div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                    backgroundSize: '40px 40px',
                  }}
                  animate={{ 
                    backgroundPosition: ['0px 0px', '40px 40px'],
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Floating orbs */}
              <motion.div
                className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                    Ready to Get Started?
                  </h3>
                  <p className="text-lg text-blue-100">
                    Join thousands of healthcare providers already using Sehatrix AI
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-2xl text-lg"
                    whileHover={{ 
                      scale: 1.05, 
                      y: -3,
                      boxShadow: '0 20px 60px rgba(255, 255, 255, 0.4)'
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Schedule Demo
                    </span>
                  </motion.button>

                  <motion.button
                    className="px-8 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-blue-600 transition-all text-lg"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Pricing
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
