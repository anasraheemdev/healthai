import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Microscope, MessageCircle, Phone, FileText, FolderOpen, Sparkles, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import CalendlyWidget from './CalendlyWidget';
import { scrollToSection } from '../utils/helpers';

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [showCalendly, setShowCalendly] = useState(false);

  const features = [
    {
      icon: Microscope,
      title: 'AI Case Reference Model',
      description: 'Advanced pattern matching against millions of medical cases for accurate differential diagnosis and treatment recommendations.',
      gradient: 'from-blue-500 to-cyan-500',
      benefits: ['99.2% Accuracy', 'Real-time Analysis', 'Million+ Cases'],
      color: 'blue',
    },
    {
      icon: MessageCircle,
      title: 'AI Health Companion',
      description: '24/7 intelligent chatbot providing instant health advice, medication reminders, and personalized wellness tips.',
      gradient: 'from-purple-500 to-pink-500',
      benefits: ['24/7 Available', 'Multi-language', 'HIPAA Secure'],
      color: 'purple',
    },
    {
      icon: Phone,
      title: 'AI Calling Agent',
      description: 'Automated appointment scheduling, prescription refills, and patient follow-ups with natural voice interaction.',
      gradient: 'from-green-500 to-emerald-500',
      benefits: ['Voice Recognition', 'Auto-Schedule', 'Smart Routing'],
      color: 'green',
    },
    {
      icon: FileText,
      title: 'AI Report Reader & Predictor',
      description: 'Instant analysis of medical reports, lab results, and imaging with predictive health insights and risk assessment.',
      gradient: 'from-orange-500 to-red-500',
      benefits: ['Instant Analysis', 'Risk Assessment', 'Trend Detection'],
      color: 'orange',
    },
    {
      icon: FolderOpen,
      title: 'Intelligent Health History',
      description: 'Comprehensive patient timeline with AI-driven insights, trend analysis, and proactive health recommendations.',
      gradient: 'from-indigo-500 to-blue-500',
      benefits: ['Complete Timeline', 'AI Insights', 'Predictive Care'],
      color: 'indigo',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section id="features" ref={ref} className="relative py-32 overflow-hidden bg-gradient-to-b from-blue-50 via-white to-gray-50">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Background gradient orbs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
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
              Core AI Modules
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Powered by{' '}
            <span className="gradient-text">Advanced AI</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Five intelligent modules working together to revolutionize healthcare delivery
            and transform patient outcomes with cutting-edge technology
          </p>
        </motion.div>

        {/* Enhanced Features grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              {/* Premium Card with glassmorphism */}
              <motion.div 
                className="relative h-full bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/60 overflow-hidden"
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  boxShadow: '0 30px 70px rgba(0, 123, 255, 0.2)',
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  animate={hoveredIndex === index ? { 
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  } : {}}
                  style={{ backgroundSize: '200% 200%' }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {/* Glow effect */}
                <motion.div
                  className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`}
                />

                {/* Animated corner accent */}
                <motion.div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-bl-full`}
                  initial={{ scale: 0, rotate: 0 }}
                  animate={hoveredIndex === index ? { 
                    scale: 1.5, 
                    rotate: 90 
                  } : { scale: 0, rotate: 0 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon with advanced animation */}
                  <motion.div
                    className={`relative w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-2xl overflow-hidden`}
                    whileHover={{ 
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.15 
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Icon background pattern */}
                    <motion.div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                        backgroundSize: '10px 10px',
                      }}
                      animate={hoveredIndex === index ? { 
                        backgroundPosition: ['0px 0px', '10px 10px'],
                      } : {}}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    
                    <feature.icon className="w-10 h-10 text-white relative z-10" strokeWidth={2} />
                    
                    {/* Pulsing ring */}
                    <motion.div
                      className="absolute inset-0 border-4 border-white/40 rounded-2xl"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />
                  </motion.div>

                  {/* Title with gradient on hover */}
                  <motion.h3 
                    className="text-2xl font-bold text-gray-900 mb-4 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300"
                  >
                    {feature.title}
                  </motion.h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Benefits list */}
                  <motion.div 
                    className="space-y-2 mb-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={hoveredIndex === index ? { 
                      opacity: 1, 
                      height: 'auto' 
                    } : { 
                      opacity: 0, 
                      height: 0 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {feature.benefits.map((benefit, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-2 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={hoveredIndex === index ? { 
                          opacity: 1, 
                          x: 0 
                        } : { 
                          opacity: 0, 
                          x: -20 
                        }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <CheckCircle className={`w-4 h-4 text-${feature.color}-600`} />
                        <span className="text-gray-700 font-medium">{benefit}</span>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Learn more link with arrow animation */}
                  <motion.div
                    className={`flex items-center gap-2 text-${feature.color}-600 font-bold cursor-pointer`}
                    whileHover={{ x: 5 }}
                  >
                    <span>Explore Module</span>
                    <motion.div
                      animate={hoveredIndex === index ? { 
                        x: [0, 5, 0] 
                      } : {}}
                      transition={{ 
                        duration: 1, 
                        repeat: Infinity 
                      }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Floating badge */}
                <motion.div
                  className={`absolute -top-3 -right-3 w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-full flex items-center justify-center shadow-xl`}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { 
                    scale: 1, 
                    rotate: 0 
                  } : { 
                    scale: 0, 
                    rotate: -180 
                  }}
                  transition={{ 
                    delay: index * 0.1, 
                    type: "spring",
                    stiffness: 200 
                  }}
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.2 
                  }}
                >
                  <Zap className="w-8 h-8 text-white" />
                </motion.div>

                {/* Number badge */}
                <motion.div
                  className={`absolute -bottom-3 -left-3 w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-full flex items-center justify-center shadow-lg text-white font-bold text-xl`}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ 
                    delay: 0.5 + index * 0.1, 
                    type: "spring" 
                  }}
                >
                  {index + 1}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Bottom CTA Section */}
        <motion.div
          className="relative mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {/* CTA Card */}
          <div className="relative bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-600 rounded-3xl p-12 md:p-16 overflow-hidden shadow-2xl">
            {/* Animated background pattern */}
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

            {/* Floating elements */}
            <motion.div
              className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
              animate={{
                scale: [1.5, 1, 1.5],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 }}
              >
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                  Ready to Transform Healthcare?
                </h3>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                  Schedule a personalized demo and see how our AI modules can revolutionize
                  your practice or healthcare facility
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <motion.button
                    onClick={() => setShowCalendly(true)}
                    className="px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl shadow-2xl hover:shadow-white/50 transition-all text-lg cursor-pointer"
                    whileHover={{ 
                      scale: 1.05, 
                      y: -3,
                      boxShadow: '0 20px 60px rgba(255, 255, 255, 0.3)'
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Request a Demo
                    </span>
                  </motion.button>

                  <motion.button
                    onClick={() => scrollToSection('team')}
                    className="px-10 py-5 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-blue-600 transition-all text-lg cursor-pointer"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Meet the Team
                  </motion.button>
                </div>

                {/* Trust indicators */}
                <motion.div
                  className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.5 }}
                >
                  {[
                    '✓ HIPAA Compliant',
                    '✓ SOC 2 Certified',
                    '✓ 256-bit Encryption',
                    '✓ 24/7 Support',
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="text-sm font-semibold"
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.6 + i * 0.1 }}
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Calendly Widget Modal */}
      {showCalendly && (
        <CalendlyWidget onClose={() => setShowCalendly(false)} />
      )}
    </section>
  );
};

export default Features;
