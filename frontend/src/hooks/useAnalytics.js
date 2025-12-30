import axios from 'axios';

const useAnalytics = () => {
  const trackEvent = async (eventType, data = {}) => {
    try {
      // Only track events in production or if specifically enabled
      const enableAnalytics = process.env.NODE_ENV === 'production' || 
                            process.env.REACT_APP_ENABLE_ANALYTICS === 'true';
      
      if (!enableAnalytics) {
        // In development, just log to console if desired
        if (process.env.REACT_APP_LOG_ANALYTICS === 'true') {
          console.log('Analytics event (not sent):', { eventType, page: window.location.pathname, ...data });
        }
        return;
      }
      
      await axios.post('/api/analytics/track', {
        eventType,
        page: window.location.pathname,
        ...data
      });
    } catch (error) {
      // Fail silently to avoid disrupting user experience
      console.warn('Analytics tracking failed:', error.message);
    }
  };

  return { trackEvent };
};

export default useAnalytics;