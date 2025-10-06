import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Activity, Shield, Zap, Brain, Heart, Sparkles, CheckCircle2, ArrowRight, Play, Pause, LineChart, Users, Clock } from 'lucide-react';
import { scrollToSection } from '../utils/helpers';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  const capabilities = [
    {
      number: '01',
      title: 'Intelligent Diagnosis',
      description: 'Our AI analyzes symptoms, medical history, and lab results to provide accurate diagnostic suggestions in seconds.',
      icon: Brain,
      gradient: 'from-blue-600 to-cyan-500',
      stats: { accuracy: '99.2%', speed: '2.1s' },
    },
    {
      number: '02',
      title: 'Predictive Analytics',
      description: 'Machine learning models predict health risks and recommend preventive measures before issues arise.',
      icon: LineChart,
      gradient: 'from-purple-600 to-pink-500',
      stats: { accuracy: '95.8%', speed: '1.8s' },
    },
    {
      number: '03',
      title: 'Patient Engagement',
      description: '24/7 AI companion provides personalized health guidance, medication reminders, and wellness coaching.',
      icon: Users,
      gradient: 'from-green-600 to-emerald-500',
      stats: { accuracy: '97.5%', speed: '<1s' },
    },
  ];

  const principles = [
    { icon: Shield, text: 'Privacy First', description: 'End-to-end encryption' },
    { icon: Zap, text: 'Lightning Fast', description: 'Sub-second response' },
    { icon: Heart, text: 'Patient Centric', description: 'Human-centered AI' },
    { icon: CheckCircle2, text: 'Clinically Validated', description: 'Evidence-based AI' },
  ];

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
      {/* Minimal elegant background */}
      <div className="absolute inset-0">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(0, 123, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 123, 255, 0.3) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Soft gradient orb */}
        <motion.div
          className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-400/20 via-cyan-400/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Compact Premium Header */}
        <motion.div
          className="max-w-5xl mx-auto mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-xl rounded-full shadow-lg border border-blue-100 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="font-bold text-blue-600 text-sm uppercase tracking-wide">How It Works</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            AI-Powered Healthcare,{' '}
            <span className="gradient-text">Simplified</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sehatrix combines cutting-edge AI with clinical expertise to deliver 
            faster, smarter, and more personalized healthcare for everyone.
          </p>
        </motion.div>

        {/* Bento-Style Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Large Platform Showcase - Spans 7 columns */}
          <motion.div
            className="lg:col-span-7 relative group"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="relative bg-white/95 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border border-white/60 overflow-hidden h-full min-h-[500px]">
              {/* Premium corner decoration */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-br-full" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-500/20 to-pink-500/20 rounded-tl-full" />

              {/* Subtle animated grid */}
              <div className="absolute inset-0 opacity-[0.02]">
                <motion.div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(0, 123, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 123, 255, 0.5) 1px, transparent 1px)',
                    backgroundSize: '50px 50px',
                  }}
                  animate={{ 
                    backgroundPosition: ['0px 0px', '50px 50px'],
                  }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Content */}
              <div className="relative">
                {/* Header with play/pause */}
                <motion.div
                  className="flex items-start justify-between mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <motion.div
                        className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl"
                        animate={{ 
                          rotate: [0, 360],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <Brain className="w-7 h-7 text-white" strokeWidth={2.5} />
                      </motion.div>
                      <div>
                        <h3 className="text-3xl font-extrabold text-gray-900">
                          The Sehatrix Platform
                        </h3>
                        <p className="text-blue-600 font-bold text-sm">Multi-modal AI Healthcare System</p>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                      A comprehensive AI ecosystem integrating clinical intelligence, 
                      real-time patient data, and predictive analytics to transform healthcare delivery 
                      and improve outcomes.
                    </p>
                  </div>

                  <motion.button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center hover:from-blue-200 hover:to-cyan-200 transition-all shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isPlaying ? <Pause className="w-5 h-5 text-blue-600" /> : <Play className="w-5 h-5 text-blue-600 ml-0.5" />}
                  </motion.button>
                </motion.div>

                {/* AI Modules Visualization */}
                <div className="grid grid-cols-5 gap-3 mb-8">
                  {['Case Analysis', 'Health Bot', 'Voice AI', 'Report AI', 'Smart History'].map((module, i) => (
                    <motion.div
                      key={i}
                      className="relative group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border-2 border-blue-100 group-hover:border-blue-300 transition-all shadow-lg">
                        <motion.div
                          className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl mx-auto mb-2 flex items-center justify-center shadow-lg"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <span className="text-white font-bold text-sm">{i + 1}</span>
                        </motion.div>
                        <p className="text-xs font-bold text-gray-700 text-center leading-tight">{module}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Central AI Brain Network */}
                <div className="relative h-48 flex items-center justify-center">
                  {/* Main brain node */}
                  <motion.div
                    className="relative z-20"
                    animate={isPlaying ? { 
                      scale: [1, 1.05, 1],
                    } : {}}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <motion.div
                      className="relative w-32 h-32 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl"
                      style={{ backgroundSize: '200% 200%' }}
                      animate={isPlaying ? { 
                        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                        boxShadow: [
                          '0 0 40px rgba(0, 123, 255, 0.6)',
                          '0 0 80px rgba(0, 209, 255, 0.8)',
                          '0 0 40px rgba(0, 123, 255, 0.6)',
                        ]
                      } : {}}
                      transition={{ 
                        backgroundPosition: { duration: 8, repeat: Infinity },
                        boxShadow: { duration: 4, repeat: Infinity }
                      }}
                    >
                      <Brain className="w-16 h-16 text-white" strokeWidth={2} />
                      
                      {/* Orbiting rings */}
                      {isPlaying && [0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute inset-0 border-2 border-white/40 rounded-3xl"
                          animate={{
                            scale: [1, 1.6, 1],
                            opacity: [0.6, 0, 0.6],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 1,
                          }}
                        />
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Orbiting nodes */}
                  {isPlaying && [
                    { angle: 0, icon: Activity, color: 'from-blue-500 to-blue-600' },
                    { angle: 72, icon: Heart, color: 'from-pink-500 to-rose-600' },
                    { angle: 144, icon: Shield, color: 'from-green-500 to-emerald-600' },
                    { angle: 216, icon: Zap, color: 'from-yellow-500 to-orange-600' },
                    { angle: 288, icon: Clock, color: 'from-purple-500 to-pink-600' },
                  ].map((node, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-14 h-14 bg-gradient-to-br ${node.color} rounded-2xl shadow-xl flex items-center justify-center`}
                      style={{
                        left: '50%',
                        top: '50%',
                      }}
                      animate={{
                        x: [
                          Math.cos((node.angle * Math.PI) / 180) * 100,
                          Math.cos(((node.angle + 360) * Math.PI) / 180) * 100,
                        ],
                        y: [
                          Math.sin((node.angle * Math.PI) / 180) * 100,
                          Math.sin(((node.angle + 360) * Math.PI) / 180) * 100,
                        ],
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      whileHover={{ scale: 1.3, zIndex: 30 }}
                    >
                      <node.icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                    </motion.div>
                  ))}

                  {/* Connection lines */}
                  <svg className="absolute inset-0 pointer-events-none" style={{ width: '100%', height: '100%' }}>
                    {isPlaying && [0, 72, 144, 216, 288].map((angle, i) => {
                      const x1 = 50;
                      const y1 = 50;
                      const x2 = 50 + Math.cos((angle * Math.PI) / 180) * 35;
                      const y2 = 50 + Math.sin((angle * Math.PI) / 180) * 35;
                      
                      return (
                        <motion.line
                          key={i}
                          x1={`${x1}%`}
                          y1={`${y1}%`}
                          x2={`${x2}%`}
                          y2={`${y2}%`}
                          stroke="rgba(0, 123, 255, 0.3)"
                          strokeWidth="2"
                          strokeDasharray="5,5"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 0.6 }}
                          transition={{ duration: 1.5, delay: i * 0.2 }}
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Stats Dashboard - Spans 5 columns */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {/* Live Performance Dashboard */}
            <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-3xl p-8 shadow-2xl overflow-hidden">
              {/* Animated circuit pattern */}
              <div className="absolute inset-0 opacity-10">
                <motion.div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                  }}
                  animate={{ 
                    backgroundPosition: ['0px 0px', '30px 30px'],
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Header */}
              <div className="relative flex items-center justify-between mb-8">
                <h3 className="text-2xl font-extrabold text-white">Live Performance</h3>
                <motion.div
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-full border border-green-500/30"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div
                    className="w-2.5 h-2.5 bg-green-400 rounded-full shadow-lg shadow-green-400/50"
                    animate={{ 
                      opacity: [1, 0.3, 1],
                      boxShadow: [
                        '0 0 10px rgba(74, 222, 128, 0.5)',
                        '0 0 20px rgba(74, 222, 128, 0.8)',
                        '0 0 10px rgba(74, 222, 128, 0.5)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-xs font-extrabold text-green-300 uppercase">Live</span>
                </motion.div>
              </div>

              {/* Circular stat gauges */}
              <div className="relative grid grid-cols-3 gap-6">
                {[
                  { label: 'Accuracy', value: 95, icon: Activity, gradient: 'from-blue-400 to-cyan-400' },
                  { label: 'Speed', value: 88, icon: Zap, gradient: 'from-purple-400 to-pink-400' },
                  { label: 'Uptime', value: 99, icon: Shield, gradient: 'from-green-400 to-emerald-400' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="relative"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 1 + i * 0.2, type: "spring" }}
                  >
                    {/* Circular progress background */}
                    <svg className="w-full h-auto" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="url(#gradient-${i})"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                        animate={isInView ? { 
                          strokeDashoffset: 2 * Math.PI * 40 * (1 - stat.value / 100) 
                        } : {}}
                        transition={{ delay: 1.5 + i * 0.2, duration: 2, ease: "easeOut" }}
                        style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                      />
                      <defs>
                        <linearGradient id={`gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={stat.gradient.includes('blue') ? '#3B82F6' : stat.gradient.includes('purple') ? '#A855F7' : '#10B981'} />
                          <stop offset="100%" stopColor={stat.gradient.includes('cyan') ? '#06B6D4' : stat.gradient.includes('pink') ? '#EC4899' : '#34D399'} />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Center content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.div
                        className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center mb-2 shadow-lg`}
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                      >
                        <stat.icon className="w-5 h-5 text-white" />
                      </motion.div>
                      <div className={`text-2xl font-extrabold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                        {stat.value}%
                      </div>
                      <div className="text-[10px] text-white/60 font-bold uppercase tracking-wide">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Principles Grid */}
            <div className="grid grid-cols-2 gap-4">
              {principles.map((principle, index) => (
                <motion.div
                  key={index}
                  className="relative bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/50 overflow-hidden"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0, 123, 255, 0.15)' }}
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                >
                  <motion.div
                    className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mb-3 shadow-lg"
                    animate={hoveredCard === index ? { rotate: 360 } : {}}
                    transition={{ duration: 0.6 }}
                  >
                    <principle.icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <h4 className="font-bold text-gray-900 mb-1">{principle.text}</h4>
                  <p className="text-xs text-gray-600">{principle.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Capabilities Cards - Horizontal Scroll Style */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-900">Core Capabilities</h3>
            <motion.button
              className="flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-lg rounded-xl shadow-lg border border-gray-100 font-semibold text-blue-600 hover:bg-white transition-all"
              whileHover={{ scale: 1.05, x: 5 }}
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + index * 0.15 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/60 overflow-hidden h-full">
                  {/* Number badge */}
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl flex items-center justify-center shadow-xl transform -rotate-12">
                    <span className="text-2xl font-bold text-white">{capability.number}</span>
                  </div>

                  {/* Gradient overlay on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${capability.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-br ${capability.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-xl ml-8`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                  >
                    <capability.icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </motion.div>

                  {/* Content */}
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">
                    {capability.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {capability.description}
                  </p>

                  {/* Stats badges */}
                  <div className="flex gap-3">
                    <div className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl text-center">
                      <div className={`text-xl font-bold bg-gradient-to-r ${capability.gradient} bg-clip-text text-transparent`}>
                        {capability.stats.accuracy}
                      </div>
                      <div className="text-xs text-gray-600 font-semibold">Accuracy</div>
                    </div>
                    <div className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl text-center">
                      <div className={`text-xl font-bold bg-gradient-to-r ${capability.gradient} bg-clip-text text-transparent`}>
                        {capability.stats.speed}
                      </div>
                      <div className="text-xs text-gray-600 font-semibold">Speed</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA Strip */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-3xl p-10 shadow-2xl overflow-hidden relative"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.3 }}
        >
          {/* Animated background */}
          <div className="absolute inset-0 opacity-10">
            <motion.div
              className="absolute inset-0"
              style={{
                backgroundImage: 'linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%), linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%)',
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0, 10px 10px',
              }}
              animate={{ 
                backgroundPosition: ['0px 0px', '20px 20px'],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-2">
                Trusted by Healthcare Leaders
              </h3>
              <p className="text-blue-200 text-lg">
                Join 50,000+ providers using Sehatrix AI
              </p>
            </div>
            
            <div className="flex gap-4">
              <motion.button
                onClick={() => scrollToSection('features')}
                className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-xl text-lg cursor-pointer"
                whileHover={{ scale: 1.05, y: -3, boxShadow: '0 20px 40px rgba(255, 255, 255, 0.3)' }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-blue-600 transition-all text-lg cursor-pointer"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                Contact Sales
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
