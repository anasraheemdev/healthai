// Calendly URL
export const CALENDLY_URL = 'https://calendly.com/anasraheem48/ai-health-manager';

// Smooth scroll to section
export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Open Calendly in new tab
export const openCalendly = () => {
  window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer');
};

// Open Calendly widget (can be implemented with popup)
export const openCalendlyWidget = (setShowCalendly) => {
  if (setShowCalendly) {
    setShowCalendly(true);
  } else {
    openCalendly();
  }
};

