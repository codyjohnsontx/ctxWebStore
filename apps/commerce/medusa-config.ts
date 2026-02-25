/**
 * Placeholder Medusa v2 configuration file.
 * This repo starts with an integration-first commerce API and keeps this file
 * to align deployment/runtime decisions around Medusa modules and plugins.
 */
export default {
  projectConfig: {
    databaseUrl: process.env.POSTGRES_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: process.env.CORS_ORIGIN,
      adminCors: process.env.CORS_ORIGIN,
      authCors: process.env.CORS_ORIGIN,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret"
    }
  },
  plugins: []
};
