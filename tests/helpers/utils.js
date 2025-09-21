const request = require('supertest');

// Helper function to make authenticated requests
const authenticatedRequest = (app, token) => {
  return {
    get: (url) => request(app).get(url).set('Authorization', `Bearer ${token}`),
    post: (url) => request(app).post(url).set('Authorization', `Bearer ${token}`),
    put: (url) => request(app).put(url).set('Authorization', `Bearer ${token}`),
    patch: (url) => request(app).patch(url).set('Authorization', `Bearer ${token}`),
    delete: (url) => request(app).delete(url).set('Authorization', `Bearer ${token}`)
  };
};

// Helper function to create test data
const createTestData = {
  user: (overrides = {}) => ({
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
    firstName: 'Test',
    lastName: 'User',
    ...overrides
  }),

  team: (overrides = {}) => ({
    name: 'Test Team',
    description: 'A team for testing purposes',
    ...overrides
  }),

  project: (overrides = {}) => ({
    title: 'Test Project',
    description: 'A project for testing purposes',
    status: 'active',
    ...overrides
  }),

  contribution: (overrides = {}) => ({
    type: 'commit',
    description: 'Test contribution',
    metadata: {
      commitHash: 'abc123',
      files: ['test.js']
    },
    ...overrides
  }),

  chat: (overrides = {}) => ({
    content: 'Test message',
    type: 'text',
    ...overrides
  })
};

// Helper function to wait for async operations
const waitFor = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to validate response structure
const validateResponse = (response, expectedStatus, requiredFields = []) => {
  expect(response.status).toBe(expectedStatus);
  
  if (requiredFields.length > 0) {
    requiredFields.forEach(field => {
      expect(response.body).toHaveProperty(field);
    });
  }
  
  return response.body;
};

// Helper function to check pagination response
const validatePaginatedResponse = (response, expectedStatus = 200) => {
  const body = validateResponse(response, expectedStatus, ['data', 'pagination']);
  
  expect(body.pagination).toHaveProperty('page');
  expect(body.pagination).toHaveProperty('limit');
  expect(body.pagination).toHaveProperty('total');
  expect(body.pagination).toHaveProperty('pages');
  expect(Array.isArray(body.data)).toBe(true);
  
  return body;
};

// Helper function to validate error response
const validateErrorResponse = (response, expectedStatus, errorMessage = null) => {
  expect(response.status).toBe(expectedStatus);
  expect(response.body).toHaveProperty('error');
  
  if (errorMessage) {
    expect(response.body.error).toContain(errorMessage);
  }
  
  return response.body;
};

// Helper function to generate random test data
const generateRandomData = {
  email: () => `test${Date.now()}@example.com`,
  username: () => `user${Date.now()}`,
  string: (length = 10) => Math.random().toString(36).substring(2, length + 2),
  number: (min = 1, max = 100) => Math.floor(Math.random() * (max - min + 1)) + min
};

// Helper function to mock external services
const mockServices = {
  email: {
    send: jest.fn().mockResolvedValue({ messageId: 'test-message-id' }),
    sendWelcome: jest.fn().mockResolvedValue({ messageId: 'welcome-message-id' }),
    sendPasswordReset: jest.fn().mockResolvedValue({ messageId: 'reset-message-id' })
  },
  
  notification: {
    send: jest.fn().mockResolvedValue(true),
    broadcast: jest.fn().mockResolvedValue(true)
  }
};

// Helper function to setup test environment
const setupTestEnvironment = () => {
  // Set test environment variables
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'test-jwt-secret';
  process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';
  
  // Mock console methods to reduce test noise
  const originalConsole = console;
  console.log = jest.fn();
  console.info = jest.fn();
  console.warn = jest.fn();
  
  return () => {
    // Restore console
    console.log = originalConsole.log;
    console.info = originalConsole.info;
    console.warn = originalConsole.warn;
  };
};

module.exports = {
  authenticatedRequest,
  createTestData,
  waitFor,
  validateResponse,
  validatePaginatedResponse,
  validateErrorResponse,
  generateRandomData,
  mockServices,
  setupTestEnvironment
};