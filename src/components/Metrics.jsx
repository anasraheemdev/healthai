import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';

const Counter = ({ value, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return (
    <motion.span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
};

const Metrics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const metrics = [
    {
      value: 98.5,
      suffix: '%',
      label: 'Diagnostic Accuracy',
      description: 'AI-powered precision in medical diagnosis',
      icon: '🎯',
      color: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10',
    },
    {
      value: 2.5,
      suffix: 'x',
      label: 'Faster Processing',
      description: 'Reduced appointment booking time',
      icon: '⚡',
      color: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
    },
    {
      value: 250,
      suffix: 'K+',
      label: 'Active Users',
      description: 'Growing healthcare community',
      icon: '👥',
      color: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient orbs */}
        <motion.div
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 80, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -80, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Top gradient line */}
      <motion.div
        className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Bottom gradient line */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        animate={{
          x: ['100%', '-100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Enhanced Section header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full text-cyan-300 text-sm font-semibold border border-white/20">
              Real Impact
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Proven Results in
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-white to-cyan-300 bg-clip-text text-transparent">
              Healthcare Innovation
            </span>
          </h2>
          
          <p className="text-base md:text-lg text-blue-100/80 max-w-2xl mx-auto">
            Real-world impact powered by artificial intelligence
          </p>
        </motion.div>

        {/* Premium Metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
            >
              {/* Outer glow effect */}
              <motion.div
                className={`absolute -inset-1 bg-gradient-to-r ${metric.color} rounded-3xl opacity-0 group-hover:opacity-40 blur-2xl transition-all duration-500`}
                initial={false}
              />
              
              {/* Main Card with enhanced glassmorphism */}
              <motion.div
                className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/30 shadow-2xl overflow-hidden"
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Gradient background overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${metric.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                
                {/* Animated shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                  initial={{ x: '-200%' }}
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.8 }}
                />

                <div className="relative z-10">
                  {/* Icon with background */}
                  <motion.div
                    className="mb-6 inline-flex"
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${metric.color} rounded-2xl flex items-center justify-center shadow-xl`}>
                      <span className="text-3xl">{metric.icon}</span>
                    </div>
                  </motion.div>

                  {/* Value with enhanced styling */}
                  <div className={`text-5xl md:text-6xl font-black bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-3`}>
                    <Counter value={metric.value} suffix={metric.suffix} />
                  </div>

                  {/* Label */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                    {metric.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-blue-100/80">
                    {metric.description}
                  </p>

                  {/* Animated progress line */}
                  <motion.div
                    className="mt-6 h-1 bg-white/20 rounded-full overflow-hidden"
                  >
                    <motion.div
                      className={`h-full bg-gradient-to-r ${metric.color} rounded-full`}
                      initial={{ width: '0%' }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{ delay: 0.8 + index * 0.2, duration: 1.2, ease: "easeOut" }}
                    />
                  </motion.div>
                </div>
                
                {/* Corner accent */}
                <motion.div
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${metric.color} opacity-10 rounded-bl-full`}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 1 + index * 0.1 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Bottom decorative element */}
        <motion.div
          className="mt-20 flex flex-col items-center gap-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 1 }}
        >
          {/* Animated line */}
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full"
            animate={{
              scaleX: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />
          
          {/* Trust badge */}
          <motion.div
            className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl rounded-full border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <span className="text-lg">✨</span>
            </motion.div>
            <span className="text-white text-sm font-semibold">Trusted by Healthcare Professionals</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Elegant bottom wave */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <motion.path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="white"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </section>
  );
};

export default Metrics;


