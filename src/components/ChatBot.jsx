import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, Calendar, Mail, Phone, Linkedin, MapPin, Globe } from 'lucide-react';
import Groq from 'groq-sdk';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hi! 👋 I\'m Sehatrix AI Assistant powered by ObrixLabs. How can I help you today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize GROQ client
  const getGroqResponse = async (userMessage) => {
    try {
      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true
      });

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `You are Sehatrix AI Assistant, a specialized healthcare AI chatbot powered by Obrix Labs. 

STRICT SCOPE - You ONLY answer questions about:
1. Sehatrix platform and its features
2. Healthcare AI solutions and services
3. Obrix Labs (the company behind Sehatrix)
4. Booking appointments and consultations
5. Contact information and support
6. Pricing and beta program
7. Team and company information
8. Security and compliance

If a question is NOT related to these topics, politely redirect the user back to Sehatrix-related topics.

About Sehatrix:
- AI-powered healthcare platform by Obrix Labs
- 5 core modules: AI Diagnosis, Virtual Consultations, Emergency Response, Smart Medical Records, Research Database
- 98.5% diagnostic accuracy, 250K+ users, 2.5x faster processing
- HIPAA Compliant, SOC 2 Certified, 256-bit Encrypted

About Obrix Labs:
- Technology company specializing in AI, full-stack development, data science
- Location: H-8, Islamabad, Pakistan
- Website: https://obrixlabs.com
- LinkedIn: https://www.linkedin.com/company/obrix-labs

Contact Information:
- Email: anasraheem@obrixlabs.com
- Phone/WhatsApp: +92 346 2440356
- Location: H-8, Islamabad, Pakistan
- Schedule: https://calendly.com/anasraheem48/ai-health-manager
- Team: Led by Anas Raheem (Founder & CEO)

Response Formatting:
- Use **bold text** for emphasis (e.g., **important terms**)
- Use *italic text* for subtle emphasis (e.g., *learn more*)
- Use [text](URL) for hyperlinks (e.g., [Book a meeting](https://calendly.com/anasraheem48))
- Keep responses 2-3 paragraphs max
- Use emojis appropriately
- If question is off-topic, say: "I'm specifically designed to help with Sehatrix healthcare solutions. Could you ask me about our AI features, appointments, or services instead?"`
          },
          {
            role: 'user',
            content: userMessage
          }
        ],
        model: 'llama-3.1-8b-instant',
        temperature: 0.7,
        max_tokens: 500,
      });

      return chatCompletion.choices[0]?.message?.content || getFallbackResponse(userMessage);
    } catch (error) {
      console.error('GROQ API Error:', error);
      return getFallbackResponse(userMessage);
    }
  };

  // Fallback Response Logic (used if GROQ API fails)
  const getFallbackResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Off-topic detection - Check if question is NOT related to Sehatrix/Healthcare/Obrix
    const healthcareKeywords = /sehatrix|health|medical|doctor|patient|diagnosis|hospital|clinic|appointment|consultation|obrix|ai|disease|treatment|medicine|healthcare/i;
    const offTopicKeywords = /weather|sports|politics|recipe|cooking|movie|game|music|joke|story|news(?!.*(health|medical))/i;
    
    if (offTopicKeywords.test(message) && !healthcareKeywords.test(message)) {
      return "I'm specifically designed to help with **Sehatrix healthcare solutions**. 🏥\n\nI can answer questions about:\n\n→ Our AI diagnosis and healthcare features\n→ Booking appointments and consultations\n→ Obrix Labs and our team\n→ Pricing and beta program\n→ Contact information\n\nHow can I help you with Sehatrix today? 😊";
    }
    
    // Greetings
    if (message.match(/hello|hi|hey|greetings/)) {
      return "Hello! 👋 Welcome to **Sehatrix**, powered by [Obrix Labs](https://obrixlabs.com).\n\nI'm here to help you with our *AI-powered healthcare solutions*. What would you like to know?";
    }
    
    // About Sehatrix
    if (message.match(/what is sehatrix|about sehatrix|tell me about/)) {
      return "**Sehatrix** is a cutting-edge AI healthcare platform developed by [Obrix Labs](https://obrixlabs.com) that revolutionizes patient care through:\n\n→ **Intelligent diagnosis**\n→ **Predictive analytics**\n→ **Personalized treatment recommendations**\n\nWe combine advanced AI with medical expertise for better healthcare outcomes. 🏥✨";
    }
    
    // About Obrix Labs
    if (message.match(/obrix|obrixlabs|who made|developer|company/)) {
      return "**Sehatrix** is powered by [Obrix Labs](https://obrixlabs.com) 🚀\n\nObrix Labs is a *technology-driven software solutions company* specializing in:\n\n→ AI innovation\n→ Full-stack development\n→ Data science solutions\n\n**Location:** H-8, Islamabad, Pakistan\n\nWe help businesses scale with cutting-edge technology!";
    }
    
    // Features
    if (message.match(/feature|what can|capabilities|modules/)) {
      return "**Our 5 Core AI Modules:**\n\n→ **AI Diagnosis** - Accurate disease detection\n→ **Virtual Consultations** - 24/7 doctor access\n→ **Emergency Response** - Instant critical care\n→ **Smart Medical Records** - Secure health data\n→ **Research Database** - Medical insights\n\nWould you like to know more about any specific feature?";
    }
    
    // Diagnosis
    if (message.match(/diagnos|detect|disease|medical condition/)) {
      return "Our **AI Diagnosis System** uses advanced machine learning to analyze:\n\n→ Symptoms\n→ Medical history\n→ Diagnostic images\n\n**Accuracy:** 98.5% 🎯\n\nIt assists doctors in making *faster, more accurate diagnoses*. Want to learn more? 🔬";
    }
    
    // Consultations
    if (message.match(/consult|doctor|appointment|talk to doctor/)) {
      return "**Schedule a Consultation** with our healthcare experts!\n\nOptions:\n\n→ [Book via Calendly](https://calendly.com/anasraheem48/ai-health-manager) 📅\n→ Virtual consultation 💬\n→ Contact our medical team 📧\n\nHow can I help you today?";
    }
    
    // Book appointment
    if (message.match(/book|schedule|appointment|calendly|meeting/)) {
      return "**Great!** Let's schedule your consultation! 📅\n\nYou can:\n\n→ [Book directly via Calendly](https://calendly.com/anasraheem48/ai-health-manager)\n→ Click the 'Schedule Meeting' button below\n→ Use the quick action buttons at the bottom\n\nReady to proceed?";
    }
    
    // Beta/Early Access
    if (message.match(/beta|early access|signup|join|register/)) {
      return "**Exciting!** 🎉 We're accepting *beta testers*!\n\n**How to Request Early Access:**\n\n→ Fill out the contact form on the page\n→ Click 'Request Early Access' button\n→ Share your use case with us\n→ [Email us directly](mailto:anasraheem@obrixlabs.com)\n\nWe'll respond within **24 hours**!";
    }
    
    // Pricing
    if (message.match(/price|cost|pricing|how much|payment|subscription/)) {
      return "**Flexible Pricing Plans** tailored to your needs:\n\n→ **Healthcare Providers** 💼\n→ **Individual Patients** 👤\n→ **Medical Institutions** 🏥\n\nFor *detailed pricing information*, please [contact our team](mailto:anasraheem@obrixlabs.com) or use the quick action buttons below!";
    }
    
    // Team
    if (message.match(/team|who|founder|behind|ceo|anas/)) {
      return "**Sehatrix Team** 👥\n\n**Leadership:**\n→ **Anas Raheem** - Founder & CEO at [Obrix Labs](https://obrixlabs.com)\n\n**Our Team includes:**\n→ AI engineers\n→ Full-stack developers\n→ Data scientists\n→ Healthcare professionals\n\nObrix Labs specializes in *AI solutions and digital transformation*!";
    }
    
    // Contact
    if (message.match(/contact|email|reach|support|help|phone|whatsapp|location/)) {
      return "**Contact Information:** 📞\n\n→ **Email:** [anasraheem@obrixlabs.com](mailto:anasraheem@obrixlabs.com)\n→ **Phone/WhatsApp:** [+92 346 2440356](https://wa.me/923462440356)\n→ **Location:** H-8, Islamabad, Pakistan\n→ **LinkedIn:** [company/obrix-labs](https://www.linkedin.com/company/obrix-labs)\n→ **Website:** [obrixlabs.com](https://obrixlabs.com)\n\n*Use the quick action buttons below for instant access!* ⚡";
    }
    
    // Security/Privacy
    if (message.match(/secure|privacy|safe|data|hipaa|gdpr/)) {
      return "**Security Features:** 🔒\n\n✅ **HIPAA Compliant**\n✅ **SOC 2 Certified**\n✅ **256-bit Encrypted**\n✅ **GDPR Ready**\n\nYour *medical data* is always encrypted and **never shared** without your consent!";
    }
    
    // Technology
    if (message.match(/technology|how does|ai|machine learning|tech stack/)) {
      return "**Sehatrix Technology Stack:**\n\n→ 🧠 **Deep Learning Models**\n→ 📊 **Predictive Analytics**\n→ 🔬 **Computer Vision** for Medical Imaging\n→ 💡 **Natural Language Processing**\n→ ⚡ **Real-time Data Processing**\n\nBuilt with *cutting-edge technology* for the best healthcare outcomes!";
    }
    
    // Accuracy
    if (message.match(/accuracy|reliable|trust|how accurate/)) {
      return "**Performance Metrics:** 🎯\n\n✓ **98.5%** Diagnostic Accuracy\n✓ **2.5x** Faster Processing\n✓ **250K+** Active Users\n✓ Validated by *Medical Professionals*\n\nOur AI meets the **highest standards** of healthcare quality!";
    }
    
    // Thanks
    if (message.match(/thank|thanks|appreciate/)) {
      return "You're very welcome! 😊\n\nIs there anything else you'd like to know about **Sehatrix**? I'm here to help!";
    }
    
    // Goodbye
    if (message.match(/bye|goodbye|see you|exit|close/)) {
      return "Thank you for chatting with me! 👋💙\n\nIf you have more questions later, I'll be right here. *Take care and stay healthy!*";
    }
    
    // Default response
    return "I'm here to help with **Sehatrix healthcare solutions**! 😊\n\n**I can assist with:**\n\n→ Our AI Features & Capabilities\n→ Booking [appointments](https://calendly.com/anasraheem48/ai-health-manager)\n→ Pricing & Beta Program\n→ [Contact information](mailto:anasraheem@obrixlabs.com)\n\n*Use the quick action buttons below for instant access!*";
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return;

    const userMessageText = inputMessage;

    // Add user message
    const userMsg = {
      type: 'user',
      text: userMessageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    // Show typing indicator
    setIsTyping(true);

    // Get AI response from GROQ (or fallback)
    try {
      const botResponse = await getGroqResponse(userMessageText);
      const botMsg = {
        type: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error('Error getting response:', error);
      const botMsg = {
        type: 'bot',
        text: getFallbackResponse(userMessageText),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Quick action buttons
  const quickActions = [
    { text: '📅 Book Meeting', message: 'I want to schedule a meeting' },
    { text: '🔬 Learn Features', message: 'Tell me about your features' },
    { text: '🎯 Join Beta', message: 'How can I join the beta program?' },
    { text: '🏢 About Obrix Labs', message: 'Tell me about Obrix Labs' }
  ];

  // Contact action buttons
  const contactActions = [
    { 
      icon: Calendar, 
      label: 'Schedule Meeting', 
      action: () => window.open('https://calendly.com/anasraheem48/ai-health-manager', '_blank'),
      gradient: 'from-blue-500 to-blue-600'
    },
    { 
      icon: Mail, 
      label: 'Email Us', 
      action: () => window.location.href = 'mailto:anasraheem@obrixlabs.com',
      gradient: 'from-red-500 to-red-600'
    },
    { 
      icon: Phone, 
      label: 'WhatsApp', 
      action: () => window.open('https://wa.me/923462440356', '_blank'),
      gradient: 'from-green-500 to-green-600'
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      action: () => window.open('https://www.linkedin.com/company/obrix-labs', '_blank'),
      gradient: 'from-blue-600 to-blue-700'
    },
    { 
      icon: MapPin, 
      label: 'Location', 
      action: () => window.open('https://maps.google.com/?q=H-8+Islamabad+Pakistan', '_blank'),
      gradient: 'from-purple-500 to-purple-600'
    },
    { 
      icon: Globe, 
      label: 'Website', 
      action: () => window.open('https://obrixlabs.com', '_blank'),
      gradient: 'from-cyan-500 to-cyan-600'
    }
  ];

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full shadow-2xl flex items-center justify-center group hover:shadow-blue-500/50 transition-all duration-300"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-blue-400/30 rounded-full"
            />
            <MessageCircle className="w-7 h-7 text-white relative z-10" />
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-[380px] h-[85vh] sm:h-[550px] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 p-3 sm:p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full border-2 border-blue-600" />
                </div>
                <div>
                  <h3 className="text-white font-semibold flex items-center gap-1.5 text-sm sm:text-base">
                    Sehatrix AI
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                  </h3>
                  <p className="text-blue-100 text-[10px] sm:text-xs">by Obrix Labs • Online 24/7</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 sm:w-8 sm:h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gray-50">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-end gap-1.5 sm:gap-2 max-w-[85%] sm:max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.type === 'bot' 
                        ? 'bg-gradient-to-br from-blue-500 to-cyan-500' 
                        : 'bg-gradient-to-br from-gray-600 to-gray-700'
                    }`}>
                      {msg.type === 'bot' ? (
                        <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      ) : (
                        <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      )}
                    </div>
                    <div>
                      <div className={`rounded-2xl px-3 py-2 sm:px-4 sm:py-3 ${
                        msg.type === 'bot'
                          ? 'bg-white shadow-md'
                          : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white'
                      }`}>
                        <div className="text-xs sm:text-sm whitespace-pre-line leading-relaxed space-y-1.5 sm:space-y-2">
                          {msg.text.split('\n').map((line, i) => {
                            // Parse markdown-style formatting
                            const parseFormatting = (text) => {
                              const elements = [];
                              let remaining = text;
                              let key = 0;
                              
                              // Parse bold, italic, and links
                              const regex = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|\[([^\]]+)\]\(([^)]+)\)/g;
                              let lastIndex = 0;
                              let match;
                              
                              while ((match = regex.exec(text)) !== null) {
                                // Add text before match
                                if (match.index > lastIndex) {
                                  elements.push(<span key={key++}>{text.slice(lastIndex, match.index)}</span>);
                                }
                                
                                if (match[1]) {
                                  // Bold **text**
                                  elements.push(<strong key={key++} className="font-bold text-gray-900">{match[2]}</strong>);
                                } else if (match[3]) {
                                  // Italic *text*
                                  elements.push(<em key={key++} className="italic text-gray-700">{match[4]}</em>);
                                } else if (match[5]) {
                                  // Link [text](url)
                                  elements.push(
                                    <a 
                                      key={key++} 
                                      href={match[6]} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-blue-600 hover:text-blue-700 underline font-medium"
                                    >
                                      {match[5]}
                                    </a>
                                  );
                                }
                                
                                lastIndex = regex.lastIndex;
                              }
                              
                              // Add remaining text
                              if (lastIndex < text.length) {
                                elements.push(<span key={key++}>{text.slice(lastIndex)}</span>);
                              }
                              
                              return elements.length > 0 ? elements : text;
                            };
                            
                            // Check if line is a bullet point
                            if (line.match(/^[•✅✓→\-]/)) {
                              return (
                                <div key={i} className="flex items-start gap-2">
                                  <span className="flex-shrink-0">{line[0]}</span>
                                  <span>{parseFormatting(line.substring(1).trim())}</span>
                                </div>
                              );
                            }
                            // Check if line is a heading
                            if (line.match(/^[A-Z][^:]{0,30}:$/)) {
                              return <div key={i} className="font-bold text-blue-600 mt-2">{line}</div>;
                            }
                            // Regular line with formatting
                            return line ? <div key={i}>{parseFormatting(line)}</div> : <div key={i} className="h-2" />;
                          })}
                        </div>
                      </div>
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-1 px-1 sm:px-2">{msg.time}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-500 to-cyan-500">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-white shadow-md rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Quick Actions - Show only at start */}
              {messages.length <= 1 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="grid grid-cols-2 gap-2 mt-4"
                >
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInputMessage(action.message);
                        setTimeout(() => handleSendMessage(), 100);
                      }}
                      className="bg-white hover:bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 transition-all hover:border-blue-300 hover:shadow-md"
                    >
                      {action.text}
                    </button>
                  ))}
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Contact Action Buttons */}
            <div className="px-3 py-2 sm:px-4 sm:py-3 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-200">
              <p className="text-[10px] sm:text-xs font-semibold text-gray-600 mb-1.5 sm:mb-2 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                Quick Actions
              </p>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {contactActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <motion.button
                      key={index}
                      onClick={action.action}
                      className={`flex flex-col items-center gap-0.5 sm:gap-1 p-1.5 sm:p-2 bg-gradient-to-br ${action.gradient} text-white rounded-lg shadow-md hover:shadow-lg transition-all`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="text-[9px] sm:text-[10px] font-medium leading-tight text-center">{action.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Input */}
            <div className="p-2.5 sm:p-4 bg-white border-t border-gray-200">
              <div className="flex gap-1.5 sm:gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 sm:px-4 sm:py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-xs sm:text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={inputMessage.trim() === ''}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl flex-shrink-0"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>
              </div>
              <p className="text-[9px] sm:text-xs text-gray-400 mt-1.5 sm:mt-2 text-center">
                Powered by Obrix Labs • Instant AI responses
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;

