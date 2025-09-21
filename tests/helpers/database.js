const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const User = require('../../models/User');
const JWTConfig = require('../../config/jwt');

let mongod;

const setupTestDB = async () => {
  try {
    // Start in-memory MongoDB instance
    mongod = await MongoMemoryServer.create();
    const mongoUri = mongod.getUri();
    
    // Connect to the in-memory database
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Test database connected');
  } catch (error) {
    console.error('Test database setup failed:', error);
    throw error;
  }
};

const teardownTestDB = async () => {
  try {
    // Clean up collections
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
    
    // Close database connection
    await mongoose.connection.close();
    
    // Stop the in-memory MongoDB instance
    if (mongod) {
      await mongod.stop();
    }
    
    console.log('Test database cleaned up');
  } catch (error) {
    console.error('Test database teardown failed:', error);
    throw error;
  }
};

const createTestUser = async (userData = {}) => {
  const defaultUserData = {
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
    firstName: 'Test',
    lastName: 'User',
    ...userData
  };

  try {
    const user = new User(defaultUserData);
    await user.save();
    
    // Generate JWT token for the user
    const token = JWTConfig.generateAccessToken({
      userId: user._id,
      email: user.email,
      username: user.username
    });

    return {
      user: {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      },
      token
    };
  } catch (error) {
    console.error('Failed to create test user:', error);
    throw error;
  }
};

const createTestTeam = async (ownerId, teamData = {}) => {
  const Team = require('../../models/Team');
  
  const defaultTeamData = {
    name: 'Test Team',
    description: 'A team for testing',
    owner: ownerId,
    members: [ownerId],
    ...teamData
  };

  try {
    const team = new Team(defaultTeamData);
    await team.save();
    return team;
  } catch (error) {
    console.error('Failed to create test team:', error);
    throw error;
  }
};

const createTestProject = async (ownerId, projectData = {}) => {
  const Project = require('../../models/Project');
  
  const defaultProjectData = {
    title: 'Test Project',
    description: 'A project for testing',
    owner: ownerId,
    members: [ownerId],
    ...projectData
  };

  try {
    const project = new Project(defaultProjectData);
    await project.save();
    return project;
  } catch (error) {
    console.error('Failed to create test project:', error);
    throw error;
  }
};

const cleanupTestData = async () => {
  try {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  } catch (error) {
    console.error('Failed to cleanup test data:', error);
    throw error;
  }
};

module.exports = {
  setupTestDB,
  teardownTestDB,
  createTestUser,
  createTestTeam,
  createTestProject,
  cleanupTestData
};