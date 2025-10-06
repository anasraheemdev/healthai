import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Heart, Zap, Activity, Brain, Shield, Award, TrendingUp, Users, Clock } from 'lucide-react';
import CalendlyWidget from './CalendlyWidget';
import { scrollToSection } from '../utils/helpers';

const HeroSection = () => {
  const [showCalendly, setShowCalendly] = useState(false);
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-32 md:pt-36 pb-16 md:pb-20 px-6 md:px-12 lg:px-20 xl:px-32">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,123,255,0.12),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(0,209,255,0.12),transparent_50%),radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08),transparent_40%)]" />
        
        {/* Large animated orbs */}
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/40 to-cyan-400/40 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-gradient-to-tl from-cyan-400/40 to-blue-500/40 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -50, 0],
            y: [0, 50, 0],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        
        {/* Floating particles with varied sizes */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 3 === 0 ? 'w-3 h-3' : i % 2 === 0 ? 'w-2 h-2' : 'w-1.5 h-1.5'} bg-gradient-to-br from-blue-400/60 to-cyan-400/60`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
        
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Enhanced text content with better hierarchy */}
          <motion.div
            className="flex-1 text-center lg:text-left max-w-3xl"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Premium badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
              className="inline-block mb-8"
            >
              <motion.div
                  className="relative px-6 py-3 bg-white/60 backdrop-blur-xl rounded-full shadow-2xl border border-white/50 overflow-hidden"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(0, 123, 255, 0.3)" }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  style={{ backgroundSize: '200% 100%' }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                
                <motion.div
                  className="relative flex items-center gap-2 text-blue-600 font-bold text-sm"
                  animate={{ 
                    textShadow: [
                      '0 0 10px rgba(0, 123, 255, 0.3)',
                      '0 0 20px rgba(0, 209, 255, 0.5)',
                      '0 0 10px rgba(0, 123, 255, 0.3)',
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    AI-Powered Healthcare Revolution
                  </span>
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full shadow-lg shadow-green-500/50" />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Main heading with stunning effects */}
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 mb-6 leading-[1.1]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
            >
              <motion.span 
                className="block mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Reimagining
              </motion.span>
              <motion.span 
                className="block mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                Healthcare Through
              </motion.span>
              <motion.span 
                className="block relative inline-block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <motion.span
                  className="relative inline-block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent"
                  style={{ 
                    backgroundSize: '200% auto',
                  }}
                  animate={{ 
                    backgroundPosition: ['0% center', '200% center'],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  Artificial Intelligence
                  {/* Glowing underline */}
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 rounded-full"
                    style={{ backgroundSize: '200% auto' }}
                    animate={{ 
                      backgroundPosition: ['0% center', '200% center'],
                      boxShadow: [
                        '0 0 20px rgba(0, 123, 255, 0.6)',
                        '0 0 40px rgba(0, 209, 255, 0.8)',
                        '0 0 20px rgba(0, 123, 255, 0.6)',
                      ]
                    }}
                    transition={{ 
                      backgroundPosition: { duration: 4, repeat: Infinity, ease: "linear" },
                      boxShadow: { duration: 2, repeat: Infinity }
                    }}
                  />
                </motion.span>
              </motion.span>
            </motion.h1>

            {/* Enhanced description */}
            <motion.p
              className="text-base md:text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              Connecting{' '}
              <span className="font-semibold text-blue-600">doctors</span>,{' '}
              <span className="font-semibold text-cyan-600">patients</span>, and{' '}
              <span className="font-semibold text-blue-700">AI</span> to deliver
              faster diagnoses and personalized care.
            </motion.p>

            {/* Premium CTA buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-white font-bold rounded-2xl shadow-2xl overflow-hidden cursor-pointer"
                style={{ backgroundSize: '200% auto' }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  backgroundPosition: '100% center',
                  boxShadow: '0 25px 60px rgba(0, 123, 255, 0.4), 0 0 60px rgba(0, 209, 255, 0.3)'
                }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  backgroundPosition: ['0% center', '200% center'],
                }}
                transition={{
                  backgroundPosition: { duration: 3, repeat: Infinity, ease: "linear" }
                }}
              >
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                  initial={{ x: '-200%' }}
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.8 }}
                />
                
                <span className="relative z-10 flex items-center justify-center gap-2 text-base">
                  <Zap className="w-5 h-5" />
                  Get Started Free
                </span>
              </motion.button>

              <motion.button
                onClick={() => setShowCalendly(true)}
                className="group relative px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-xl border-2 border-blue-600/20 overflow-hidden backdrop-blur-sm cursor-pointer"
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  borderColor: 'rgba(0, 123, 255, 0.5)',
                  boxShadow: '0 20px 50px rgba(0, 123, 255, 0.2)'
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0 }}
                />
                <span className="relative z-10 text-base">Book Consultation</span>
              </motion.button>
            </motion.div>

            {/* Enhanced trust indicators with icons */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-8 lg:gap-12 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              {[
                { icon: Users, value: '50K+', label: 'Active Patients', color: 'from-blue-600 to-cyan-500' },
                { icon: Activity, value: '1K+', label: 'Healthcare Providers', color: 'from-cyan-600 to-blue-600' },
                { icon: Award, value: '98%', label: 'AI Accuracy', color: 'from-blue-500 to-cyan-600' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="group relative text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 + i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <motion.div
                      className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg mb-1`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className={`text-2xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Premium 3D dashboard visualization */}
          <motion.div
            className="flex-1 relative max-w-xl w-full"
            initial={{ opacity: 0, scale: 0.7, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1.2, type: "spring", bounce: 0.3 }}
          >
            <motion.div
              className="relative perspective-1000"
              animate={{ y: [0, -25, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Rotating gradient background */}
              <motion.div
                className="absolute -inset-10 bg-gradient-to-br from-blue-400/50 via-cyan-400/50 to-blue-500/50 rounded-full blur-3xl"
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                  scale: { duration: 5, repeat: Infinity }
                }}
              />
              
              {/* Main glassmorphic card */}
              <motion.div 
                className="relative bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/60 overflow-hidden"
                whileHover={{ 
                  rotateY: 5,
                  rotateX: -5,
                  boxShadow: '0 40px 100px rgba(0, 123, 255, 0.3)'
                }}
                transition={{ duration: 0.5 }}
              >
                {/* Animated grid background */}
                <div className="absolute inset-0 opacity-[0.03]">
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: 'linear-gradient(rgba(0, 123, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 123, 255, 0.5) 1px, transparent 1px)',
                      backgroundSize: '30px 30px',
                    }}
                    animate={{ 
                      backgroundPosition: ['0px 0px', '30px 30px'],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Central AI brain with advanced effects */}
                <motion.div
                  className="relative w-36 h-36 mx-auto mb-8"
                  animate={{ 
                    rotate: [0, 10, 0, -10, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                >
                  {/* Pulsing rings */}
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 border-2 border-blue-400/30 rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 1,
                      }}
                    />
                  ))}

                  {/* Main brain icon */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl"
                    animate={{ 
                      boxShadow: [
                        '0 0 40px rgba(0, 123, 255, 0.6), 0 0 80px rgba(0, 209, 255, 0.4)',
                        '0 0 80px rgba(0, 209, 255, 0.8), 0 0 120px rgba(0, 123, 255, 0.6)',
                        '0 0 40px rgba(0, 123, 255, 0.6), 0 0 80px rgba(0, 209, 255, 0.4)',
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Brain className="w-24 h-24 text-white" strokeWidth={1.5} />
                  </motion.div>
                  
                  {/* Orbiting elements */}
                  {[0, 72, 144, 216, 288].map((angle, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-6 h-6 bg-gradient-to-br from-${i % 2 === 0 ? 'blue' : 'cyan'}-400 to-${i % 2 === 0 ? 'blue' : 'cyan'}-600 rounded-full shadow-xl flex items-center justify-center`}
                      style={{
                        left: '50%',
                        top: '50%',
                      }}
                      animate={{
                        x: [
                          Math.cos((angle * Math.PI) / 180) * 75,
                          Math.cos(((angle + 360) * Math.PI) / 180) * 75,
                        ],
                        y: [
                          Math.sin((angle * Math.PI) / 180) * 75,
                          Math.sin(((angle + 360) * Math.PI) / 180) * 75,
                        ],
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.2,
                      }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        className="w-1.5 h-1.5 bg-white rounded-full"
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Enhanced data visualization */}
                <div className="space-y-4 mb-6">
                  {[
                    { width: 92, color: 'from-blue-500 via-blue-600 to-cyan-600', label: 'Diagnostic Precision', icon: Activity },
                    { width: 88, color: 'from-cyan-500 via-cyan-600 to-blue-600', label: 'Patient Satisfaction', icon: Heart },
                    { width: 95, color: 'from-blue-600 via-cyan-500 to-blue-500', label: 'Response Efficiency', icon: TrendingUp },
                  ].map((bar, i) => (
                    <motion.div 
                      key={i} 
                      className="space-y-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5 + i * 0.2 }}
                    >
                      <div className="flex justify-between items-center text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <bar.icon className="w-4 h-4 text-gray-600" />
                          <span className="font-semibold">{bar.label}</span>
                        </div>
                        <motion.span 
                          className="font-bold text-blue-600"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ delay: 2 + i * 0.2, duration: 0.5 }}
                        >
                          {bar.width}%
                        </motion.span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${bar.color} rounded-full relative overflow-hidden`}
                          initial={{ width: '0%' }}
                          animate={{ width: `${bar.width}%` }}
                          transition={{ delay: 2 + i * 0.2, duration: 1.5, ease: "easeOut" }}
                        >
                          {/* Multiple shine effects */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                            animate={{ x: ['-100%', '300%'] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 2.5 + i * 0.3 }}
                          />
                          <motion.div
                            className="absolute inset-0 bg-white/20"
                            animate={{ x: ['-50%', '150%'] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: 3 + i * 0.3 }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Enhanced heartbeat visualization */}
                <motion.div 
                  className="h-20 bg-gradient-to-r from-blue-50 via-cyan-50 to-blue-50 rounded-2xl p-4 flex items-center justify-center overflow-hidden shadow-inner"
                  whileHover={{ scale: 1.02 }}
                >
                  <svg className="w-full h-full" viewBox="0 0 400 80" fill="none">
                    <motion.path
                      d="M0,40 L60,40 L75,20 L85,60 L95,30 L105,50 L115,40 L400,40"
                      stroke="url(#gradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: [0, 1, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="50%" stopColor="#06B6D4" />
                        <stop offset="100%" stopColor="#3B82F6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <motion.div
                    className="absolute w-3 h-3 bg-cyan-500 rounded-full shadow-lg"
                    animate={{
                      x: [-200, 200],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </motion.div>

              {/* Premium floating badges */}
              {[
                { icon: Shield, text: 'HIPAA Secure', position: '-top-4 -left-4', delay: 1.8, gradient: 'from-green-500 to-emerald-600' },
                { icon: Zap, text: 'Real-time AI', position: '-top-4 -right-4', delay: 2.1, gradient: 'from-yellow-500 to-orange-600' },
                { icon: Clock, text: '24/7 Available', position: '-bottom-4 -left-4', delay: 2.4, gradient: 'from-purple-500 to-pink-600' },
                { icon: Award, text: 'ISO Certified', position: '-bottom-4 -right-4', delay: 2.7, gradient: 'from-blue-500 to-cyan-600' },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  className={`absolute ${card.position} bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl p-3 flex items-center gap-2 border border-white/60`}
                  initial={{ opacity: 0, scale: 0, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: card.delay, duration: 0.6, type: "spring" }}
                  whileHover={{ scale: 1.15, y: -8, rotate: 5 }}
                >
                  <div className={`w-8 h-8 bg-gradient-to-br ${card.gradient} rounded-lg flex items-center justify-center shadow-lg`}>
                    <card.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-bold text-gray-700 whitespace-nowrap">{card.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Premium scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="flex flex-col items-center cursor-pointer group"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-sm font-semibold text-gray-600 mb-3 group-hover:text-blue-600 transition-colors">
            Discover More
          </span>
          <motion.div
            className="w-10 h-16 border-3 border-blue-600 rounded-full flex items-start justify-center p-2 shadow-lg group-hover:shadow-xl group-hover:border-cyan-500 transition-all"
            animate={{ 
              y: [0, 10, 0],
              boxShadow: [
                '0 10px 30px rgba(0, 123, 255, 0.3)',
                '0 15px 40px rgba(0, 209, 255, 0.4)',
                '0 10px 30px rgba(0, 123, 255, 0.3)',
              ]
            }}
            transition={{ 
              y: { duration: 2, repeat: Infinity },
              boxShadow: { duration: 2, repeat: Infinity }
            }}
          >
            <motion.div
              animate={{ 
                y: [0, 24, 0],
                opacity: [1, 0, 1] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2.5 h-2.5 bg-blue-600 rounded-full group-hover:bg-cyan-500"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Calendly Widget Modal */}
      {showCalendly && (
        <CalendlyWidget onClose={() => setShowCalendly(false)} />
      )}
    </section>
  );
};

export default HeroSection;
