import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Linkedin, Twitter, Mail, Github, Sparkles, Users, Award, Target } from 'lucide-react';
import { scrollToSection } from '../utils/helpers';

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const team = [
    {
      name: 'Muhammad Anas Raheem',
      role: 'Product Lead',
      gradient: 'from-blue-500 to-cyan-500',
      initials: 'MAR',
      bio: 'Visionary leader driving product strategy and innovation',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Muhammad',
    },
    {
      name: 'Shahzad Sakinder',
      role: 'AI Engineer',
      gradient: 'from-purple-500 to-pink-500',
      initials: 'SS',
      bio: 'Building cutting-edge AI solutions for healthcare',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shahzad',
    },
    {
      name: 'Eraj Jamil',
      role: 'AI Researcher',
      gradient: 'from-green-500 to-emerald-500',
      initials: 'EJ',
      bio: 'Pioneering research in medical AI and machine learning',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eraj',
    },
    {
      name: 'Kashir Waheed',
      role: 'UI/UX Developer',
      gradient: 'from-orange-500 to-red-500',
      initials: 'KW',
      bio: 'Crafting beautiful and intuitive user experiences',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kashir',
    },
    {
      name: 'Nafae Ashraf Mirza',
      role: 'Mobile App Developer',
      gradient: 'from-indigo-500 to-purple-500',
      initials: 'NAM',
      bio: 'Developing seamless mobile experiences for patients',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nafae',
    },
    {
      name: 'Zohaib Irshad',
      role: 'Backend Developer',
      gradient: 'from-cyan-500 to-blue-500',
      initials: 'ZI',
      bio: 'Engineering robust and scalable backend systems',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zohaib',
    },
    {
      name: 'Shahzad Akram',
      role: 'Marketing Director',
      gradient: 'from-pink-500 to-rose-500',
      initials: 'SA',
      bio: 'Strategizing growth and market positioning',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ShahzadA',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="team" ref={ref} className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-blue-50">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Background gradient orbs */}
      <motion.div
        className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 12, repeat: Infinity, delay: 1 }}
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
            <Users className="w-5 h-5 text-primary" />
            <span className="text-primary font-bold text-sm uppercase tracking-wider">
              Meet the Team
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Built by <span className="gradient-text">Visionaries</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            A passionate team of engineers, designers, and healthcare innovators
            working together to transform the future of medicine
          </p>
        </motion.div>

        {/* Enhanced Team grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              {/* Premium Card */}
              <motion.div 
                className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/60 overflow-hidden"
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  boxShadow: '0 30px 70px rgba(0, 123, 255, 0.25)',
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Hover gradient overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Glow effect */}
                <motion.div
                  className={`absolute -inset-1 bg-gradient-to-r ${member.gradient} rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`}
                />

                {/* Decorative corner */}
                <motion.div
                  className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${member.gradient} opacity-10 rounded-bl-full`}
                  animate={hoveredIndex === index ? { 
                    scale: 1.5, 
                    rotate: 45 
                  } : { 
                    scale: 1, 
                    rotate: 0 
                  }}
                  transition={{ duration: 0.5 }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Avatar with image */}
                  <motion.div
                    className="relative mb-6"
                    whileHover={{ scale: 1.05 }}
                  >
                    {/* Avatar container */}
                    <motion.div
                      className={`relative w-32 h-32 rounded-full overflow-hidden shadow-2xl`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      {/* Gradient border */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} p-1 rounded-full`}>
                        <div className="w-full h-full rounded-full overflow-hidden bg-white">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </motion.div>

                    {/* Animated rings */}
                    {[0, 1].map((i) => (
                      <motion.div
                        key={i}
                        className={`absolute inset-0 border-2 border-${member.gradient.split(' ')[1].replace('to-', '')} rounded-full`}
                        animate={{
                          scale: [1, 1.4, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.2 + i * 1.5,
                        }}
                      />
                    ))}

                    {/* Status badge */}
                    <motion.div
                      className={`absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br ${member.gradient} rounded-full flex items-center justify-center shadow-xl border-4 border-white`}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                      whileHover={{ rotate: 360, scale: 1.2 }}
                    >
                      <Award className="w-5 h-5 text-white" />
                    </motion.div>
                  </motion.div>

                  {/* Name with gradient on hover */}
                  <motion.h3 
                    className="text-xl font-bold text-gray-900 mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300"
                  >
                    {member.name}
                  </motion.h3>

                  {/* Role badge */}
                  <motion.div
                    className={`inline-block px-4 py-2 bg-gradient-to-r ${member.gradient} rounded-full mb-4`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <p className="text-sm font-bold text-white">
                      {member.role}
                    </p>
                  </motion.div>

                  {/* Bio - appears on hover */}
                  <motion.p
                    className="text-sm text-gray-600 mb-6"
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
                    {member.bio}
                  </motion.p>

                  {/* Social links */}
                  <motion.div 
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={hoveredIndex === index ? { 
                      opacity: 1, 
                      y: 0 
                    } : { 
                      opacity: 0, 
                      y: 10 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {[
                      { Icon: Linkedin, delay: 0 },
                      { Icon: Twitter, delay: 0.1 },
                      { Icon: Mail, delay: 0.2 },
                    ].map((social, i) => (
                      <motion.button
                        key={i}
                        className={`p-2 bg-gradient-to-r ${member.gradient} text-white rounded-lg shadow-lg`}
                        whileHover={{ scale: 1.15, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={hoveredIndex === index ? { 
                          opacity: 1, 
                          scale: 1 
                        } : { 
                          opacity: 0, 
                          scale: 0 
                        }}
                        transition={{ delay: social.delay }}
                      >
                        <social.Icon className="w-4 h-4" />
                      </motion.button>
                    ))}
                  </motion.div>
                </div>

                {/* Number badge */}
                <motion.div
                  className={`absolute -top-3 -left-3 w-10 h-10 bg-gradient-to-br ${member.gradient} rounded-full flex items-center justify-center shadow-xl text-white font-bold border-4 border-white`}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                >
                  {index + 1}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Join team CTA */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {/* Premium CTA Card */}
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

            {/* Floating orbs */}
            <motion.div
              className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10 text-center">
              <motion.div
                className="inline-flex items-center gap-3 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 }}
              >
                <Sparkles className="w-8 h-8 text-white" />
                <Target className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                Join Our Mission
              </h3>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                We're always looking for talented individuals passionate about
                healthcare innovation and AI technology
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <motion.button
                  onClick={() => scrollToSection('contact')}
                  className="px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl shadow-2xl hover:shadow-white/50 transition-all text-lg cursor-pointer"
                  whileHover={{ 
                    scale: 1.05, 
                    y: -3,
                    boxShadow: '0 20px 60px rgba(255, 255, 255, 0.3)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Join Our Team
                </motion.button>

                <motion.button
                  onClick={() => scrollToSection('about')}
                  className="px-10 py-5 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-blue-600 transition-all text-lg cursor-pointer"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Learn About Us
                </motion.button>
              </div>

              {/* Stats */}
              <motion.div
                className="mt-12 flex flex-wrap items-center justify-center gap-8"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              >
                {[
                  { value: '7+', label: 'Team Members' },
                  { value: '5', label: 'AI Modules' },
                  { value: '24/7', label: 'Innovation' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.6 + i * 0.1 }}
                  >
                    <div className="text-3xl font-extrabold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-blue-100">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
