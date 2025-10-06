// Simple SQLite-like database using localStorage for browser storage
// This provides persistent storage without needing a backend

const DB_KEY = 'sehatrix_submissions';
const NEWSLETTER_KEY = 'sehatrix_newsletter_subscribers';

// Initialize database
export const initDatabase = () => {
  if (!localStorage.getItem(DB_KEY)) {
    localStorage.setItem(DB_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(NEWSLETTER_KEY)) {
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify([]));
  }
};

// Get all submissions
export const getAllSubmissions = () => {
  try {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from database:', error);
    return [];
  }
};

// Get all newsletter subscribers
export const getAllNewsletterSubscribers = () => {
  try {
    const data = localStorage.getItem(NEWSLETTER_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading newsletter subscribers:', error);
    return [];
  }
};

// Add new submission
export const addSubmission = (formData) => {
  try {
    const submissions = getAllSubmissions();
    const newSubmission = {
      id: Date.now().toString(),
      ...formData,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };
    submissions.unshift(newSubmission); // Add to beginning
    localStorage.setItem(DB_KEY, JSON.stringify(submissions));
    return { success: true, data: newSubmission };
  } catch (error) {
    console.error('Error adding to database:', error);
    return { success: false, error: error.message };
  }
};

// Add new newsletter subscriber
export const addNewsletterSubscriber = (email) => {
  try {
    const subscribers = getAllNewsletterSubscribers();
    
    // Check if email already exists
    const existingSubscriber = subscribers.find(sub => sub.email.toLowerCase() === email.toLowerCase());
    if (existingSubscriber) {
      return { success: false, error: 'Email already subscribed', alreadyExists: true };
    }
    
    const newSubscriber = {
      id: Date.now().toString(),
      email,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };
    
    subscribers.unshift(newSubscriber); // Add to beginning
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(subscribers));
    return { success: true, data: newSubscriber };
  } catch (error) {
    console.error('Error adding newsletter subscriber:', error);
    return { success: false, error: error.message };
  }
};

// Get submission by ID
export const getSubmissionById = (id) => {
  const submissions = getAllSubmissions();
  return submissions.find(sub => sub.id === id);
};

// Delete submission
export const deleteSubmission = (id) => {
  try {
    const submissions = getAllSubmissions();
    const filtered = submissions.filter(sub => sub.id !== id);
    localStorage.setItem(DB_KEY, JSON.stringify(filtered));
    return { success: true };
  } catch (error) {
    console.error('Error deleting from database:', error);
    return { success: false, error: error.message };
  }
};

// Delete newsletter subscriber
export const deleteNewsletterSubscriber = (id) => {
  try {
    const subscribers = getAllNewsletterSubscribers();
    const filtered = subscribers.filter(sub => sub.id !== id);
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(filtered));
    return { success: true };
  } catch (error) {
    console.error('Error deleting newsletter subscriber:', error);
    return { success: false, error: error.message };
  }
};

// Clear all submissions (admin only)
export const clearAllSubmissions = () => {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify([]));
    return { success: true };
  } catch (error) {
    console.error('Error clearing database:', error);
    return { success: false, error: error.message };
  }
};

// Clear all newsletter subscribers (admin only)
export const clearAllNewsletterSubscribers = () => {
  try {
    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify([]));
    return { success: true };
  } catch (error) {
    console.error('Error clearing newsletter subscribers:', error);
    return { success: false, error: error.message };
  }
};

// Get statistics
export const getStatistics = () => {
  const submissions = getAllSubmissions();
  const subscribers = getAllNewsletterSubscribers();
  const total = submissions.length;
  const newsletterTotal = subscribers.length;
  
  // Get submissions from last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recent = submissions.filter(sub => 
    new Date(sub.timestamp) > sevenDaysAgo
  ).length;
  const newsletterRecent = subscribers.filter(sub => 
    new Date(sub.timestamp) > sevenDaysAgo
  ).length;

  // Get submissions from last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const monthly = submissions.filter(sub => 
    new Date(sub.timestamp) > thirtyDaysAgo
  ).length;
  const newsletterMonthly = subscribers.filter(sub => 
    new Date(sub.timestamp) > thirtyDaysAgo
  ).length;

  return {
    total,
    recent,
    monthly,
    newsletterTotal,
    newsletterRecent,
    newsletterMonthly,
  };
};

// Export all data as JSON (for backup)
export const exportData = () => {
  const submissions = getAllSubmissions();
  const subscribers = getAllNewsletterSubscribers();
  const data = {
    contactSubmissions: submissions,
    newsletterSubscribers: subscribers,
    exportDate: new Date().toISOString(),
    exportedBy: 'Sehatrix Admin Dashboard',
  };
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `sehatrix-data-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

// Initialize on load
initDatabase();
