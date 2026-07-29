/**
 * Environment configuration validator for AutoCare Nepal server.
 */
function checkEnvVariables() {
  const required = ['PORT', 'JWT_SECRET'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    console.warn(`[WARN] Missing optional env variables: ${missing.join(', ')}. Using default fallback settings.`);
  }
  
  return {
    port: process.env.PORT || 5000,
    jwtSecretConfigured: !!process.env.JWT_SECRET,
    mongoUriConfigured: !!process.env.MONGO_URI,
    environment: process.env.NODE_ENV || 'development'
  };
}

module.exports = checkEnvVariables;
