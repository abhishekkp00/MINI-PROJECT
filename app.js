const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const path = require('path');

// Import configuration
const config = require('./config');
const DatabaseConfig = require('./config/database');

// Import middlewares
const { globalErrorHandler } = require('./middlewares');
const rateLimiter = require('./middlewares/rateLimiter');

// Import routes
const routes = require('./routes');

class App {
  constructor() {
    this.app = express();
    this.port = config.PORT;
    
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  initializeMiddlewares() {
    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
      crossOriginEmbedderPolicy: false
    }));

    // CORS configuration
    this.app.use(cors({
      origin: config.CORS_ORIGIN,
      credentials: config.CORS_CREDENTIALS,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
    }));

    // Request parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Compression
    this.app.use(compression());

    // Logging
    if (config.NODE_ENV !== 'test') {
      this.app.use(morgan(config.NODE_ENV === 'production' ? 'combined' : 'dev'));
    }

    // Rate limiting
    this.app.use('/api/', rateLimiter.apiLimiter);
    this.app.use('/api/auth/', rateLimiter.authLimiter);

    // Static files
    this.app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        environment: config.NODE_ENV,
        database: DatabaseConfig.getConnectionState(),
        uptime: process.uptime()
      });
    });

    // API documentation endpoint
    this.app.get('/api', (req, res) => {
      res.status(200).json({
        message: 'Collaborative Project Management API',
        version: '1.0.0',
        documentation: '/api/docs',
        endpoints: {
          auth: '/api/auth',
          users: '/api/users',
          teams: '/api/teams',
          projects: '/api/projects',
          chat: '/api/chat',
          recommendations: '/api/recommendations'
        }
      });
    });
  }

  initializeRoutes() {
    // API routes
    this.app.use('/api', routes);

    // Handle 404 for API routes
    this.app.use('/api/*', (req, res) => {
      res.status(404).json({
        error: 'API endpoint not found',
        path: req.originalUrl,
        method: req.method
      });
    });

    // Handle root route
    this.app.get('/', (req, res) => {
      res.status(200).json({
        message: 'Welcome to Collaborative Project Management API',
        version: '1.0.0',
        status: 'Online',
        documentation: '/api'
      });
    });
  }

  initializeErrorHandling() {
    // 404 handler for non-API routes
    this.app.use('*', (req, res) => {
      res.status(404).json({
        error: 'Route not found',
        path: req.originalUrl,
        method: req.method
      });
    });

    // Global error handler
    this.app.use(globalErrorHandler);
  }

  async connectDatabase() {
    try {
      await DatabaseConfig.connect();
      console.log('🗄️ Database connection established');
    } catch (error) {
      console.error('❌ Database connection failed:', error.message);
      process.exit(1);
    }
  }

  async start() {
    try {
      // Connect to database
      await this.connectDatabase();

      // Start server
      const server = this.app.listen(this.port, () => {
        console.log(`🚀 Server running on port ${this.port}`);
        console.log(`🌍 Environment: ${config.NODE_ENV}`);
        console.log(`📚 API Documentation: http://localhost:${this.port}/api`);
        console.log(`💊 Health Check: http://localhost:${this.port}/health`);
      });

      // Graceful shutdown
      process.on('SIGTERM', () => {
        console.log('🛑 SIGTERM received, shutting down gracefully');
        server.close(async () => {
          await DatabaseConfig.disconnect();
          process.exit(0);
        });
      });

      process.on('SIGINT', () => {
        console.log('🛑 SIGINT received, shutting down gracefully');
        server.close(async () => {
          await DatabaseConfig.disconnect();
          process.exit(0);
        });
      });

      return server;
    } catch (error) {
      console.error('❌ Failed to start server:', error.message);
      process.exit(1);
    }
  }

  getApp() {
    return this.app;
  }
}

// Create and export app instance
const appInstance = new App();

// Start server if this file is run directly
if (require.main === module) {
  appInstance.start();
}

// Export app for testing
module.exports = appInstance.getApp();