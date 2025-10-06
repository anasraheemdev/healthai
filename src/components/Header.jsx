import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, Zap, Sparkles, ChevronRight } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 lg:px-8 pt-4 md:pt-6"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <motion.nav
        className={`container mx-auto transition-all duration-500 rounded-2xl md:rounded-3xl backdrop-blur-2xl border overflow-hidden ${
          isScrolled 
            ? 'bg-white/95 shadow-2xl border-white/60' 
            : 'bg-white/85 shadow-xl border-white/40'
        }`}
        style={{ 
          opacity: headerOpacity,
          boxShadow: isScrolled 
            ? '0 20px 50px rgba(0, 123, 255, 0.18), 0 10px 30px rgba(0, 0, 0, 0.12)' 
            : '0 10px 30px rgba(0, 123, 255, 0.12), 0 5px 15px rgba(0, 0, 0, 0.08)',
        }}
        whileHover={{ 
          boxShadow: '0 25px 60px rgba(0, 123, 255, 0.25), 0 15px 40px rgba(0, 0, 0, 0.18)',
          y: -2,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated gradient border effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(0, 123, 255, 0.1), transparent)',
          }}
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <div className="relative px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Enhanced Logo */}
            <motion.a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Logo Icon */}
              <motion.div
                className="relative w-12 h-12 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl overflow-hidden"
                style={{ backgroundSize: '200% 200%' }}
                animate={{ 
                  backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity,
                  ease: "linear" 
                }}
                whileHover={{ rotate: [0, -5, 5, 0] }}
              >
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                
                <svg className="w-7 h-7 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>

                {/* Pulsing ring */}
                <motion.div
                  className="absolute inset-0 border-2 border-white/50 rounded-xl md:rounded-2xl"
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </motion.div>

              {/* Logo Text */}
              <div className="flex flex-col">
                <motion.span 
                  className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{
                    backgroundPosition: ['0% center', '200% center'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  Sehatrix
                </motion.span>
                <span className="text-[10px] text-gray-500 font-medium tracking-wider">AI HEALTHCARE</span>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="relative px-4 py-2 text-gray-700 hover:text-blue-600 font-semibold transition-colors group"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08 }}
                  whileHover={{ y: -2 }}
                >
                  <span className="relative z-10">{link.name}</span>
                  
                  {/* Hover underline */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Hover background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                  />
                </motion.a>
              ))}
              
              {/* Premium CTA Button */}
              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="relative ml-4 px-6 py-3 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-lg overflow-hidden group"
                style={{ backgroundSize: '200% auto' }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: '0 15px 35px rgba(0, 123, 255, 0.4)',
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
                  transition={{ duration: 0.6 }}
                />
                
                <span className="relative z-10 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Get Started
                </span>
              </motion.a>
            </div>

            {/* Enhanced Mobile Menu Button */}
            <motion.button
              className="md:hidden relative p-3 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-all shadow-lg"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05, rotate: isOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X className="w-6 h-6 text-blue-600" /> : <Menu className="w-6 h-6 text-blue-600" />}
              </motion.div>
            </motion.button>
          </div>

          {/* Enhanced Mobile Navigation */}
          <motion.div
            className="md:hidden overflow-hidden"
            initial={false}
            animate={{ 
              height: isOpen ? 'auto' : 0,
              opacity: isOpen ? 1 : 0,
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <motion.div 
              className="pt-6 pb-4 space-y-2"
              initial={false}
              animate={isOpen ? "open" : "closed"}
            >
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="group relative flex items-center justify-between text-gray-700 hover:text-blue-600 font-semibold py-4 px-6 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-all"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isOpen ? { 
                    opacity: 1, 
                    x: 0 
                  } : { 
                    opacity: 0, 
                    x: -20 
                  }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 5 }}
                >
                  <span>{link.name}</span>
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    <ChevronRight className="w-5 h-5 text-blue-400" />
                  </motion.div>
                </motion.a>
              ))}
              
              {/* Mobile CTA */}
              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="block relative mt-4 px-6 py-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-xl text-center overflow-hidden group"
                style={{ backgroundSize: '200% auto' }}
                initial={{ opacity: 0, y: 10 }}
                animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Zap className="w-5 h-5" />
                  Get Started Free
                </span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.nav>
    </motion.header>
  );
};

export default Header;
