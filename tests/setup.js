const { setupTestEnvironment } = require('./helpers/utils');

// Setup test environment
const restoreEnvironment = setupTestEnvironment();

// Global test setup
beforeAll(async () => {
  // Set test timeout
  jest.setTimeout(30000);
});

// Global test teardown
afterAll(async () => {
  // Restore environment
  restoreEnvironment();
});

// Global error handling
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});