// Global API Configuration & Demo Mode Switcher

export const API_CONFIG = {
  SOIL_API_URL: import.meta.env.VITE_SOIL_API_URL || '',
  DISEASE_API_URL: import.meta.env.VITE_DISEASE_API_URL || '',
  CROP_API_URL: import.meta.env.VITE_CROP_API_URL || '',
  WEATHER_API_URL: import.meta.env.VITE_WEATHER_API_URL || '',
  ADVISOR_API_URL: import.meta.env.VITE_ADVISOR_API_URL || '',
  SENSOR_API_URL: import.meta.env.VITE_SENSOR_API_URL || '',
  MARKET_API_URL: import.meta.env.VITE_MARKET_API_URL || '',
  DEFAULT_TIMEOUT_MS: 12000,
};

// Check if live backend URLs are configured
export const isLiveBackendConfigured = (): boolean => {
  return Boolean(
    API_CONFIG.SOIL_API_URL ||
    API_CONFIG.DISEASE_API_URL ||
    API_CONFIG.CROP_API_URL
  );
};
