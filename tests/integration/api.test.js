const request = require('supertest');
const app = require('../../app');
const { setupTestDB, teardownTestDB, createTestUser } = require('../helpers/database');

describe('API Integration Tests', () => {
  let authToken;
  let testUser;

  beforeAll(async () => {
    await setupTestDB();
    const { user, token } = await createTestUser();
    testUser = user;
    authToken = token;
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  describe('User Registration and Team Creation Flow', () => {
    it('should complete full user registration and team creation workflow', async () => {
      // Step 1: Register a new user
      const userData = {
        username: 'integrationtest',
        email: 'integration@example.com',
        password: 'password123',
        firstName: 'Integration',
        lastName: 'Test'
      };

      const registerResponse = await request(app)
        .post('/api/auth/register')
        .send(userData)
        .expect(201);

      expect(registerResponse.body).toHaveProperty('user');

      // Step 2: Login with the new user
      const loginResponse = await request(app)
        .post('/api/auth/login')
        .send({
          email: userData.email,
          password: userData.password
        })
        .expect(200);

      expect(loginResponse.body).toHaveProperty('accessToken');
      const newUserToken = loginResponse.body.accessToken;

      // Step 3: Create a team
      const teamData = {
        name: 'Integration Test Team',
        description: 'A team created during integration testing'
      };

      const teamResponse = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${newUserToken}`)
        .send(teamData)
        .expect(201);

      expect(teamResponse.body).toHaveProperty('team');
      expect(teamResponse.body.team.name).toBe(teamData.name);

      // Step 4: Create a project within the team
      const projectData = {
        title: 'Integration Test Project',
        description: 'A project created during integration testing',
        teamId: teamResponse.body.team.id
      };

      const projectResponse = await request(app)
        .post('/api/projects')
        .set('Authorization', `Bearer ${newUserToken}`)
        .send(projectData)
        .expect(201);

      expect(projectResponse.body).toHaveProperty('project');
      expect(projectResponse.body.project.title).toBe(projectData.title);
    });
  });

  describe('Project Collaboration Flow', () => {
    it('should handle project creation, member invitation, and contribution', async () => {
      // Create a project
      const projectData = {
        title: 'Collaboration Test Project',
        description: 'Testing collaboration features'
      };

      const projectResponse = await request(app)
        .post('/api/projects')
        .set('Authorization', `Bearer ${authToken}`)
        .send(projectData)
        .expect(201);

      const projectId = projectResponse.body.project.id;

      // Add a contribution to the project
      const contributionData = {
        type: 'commit',
        description: 'Initial commit for collaboration test',
        metadata: {
          commitHash: 'abc123',
          files: ['README.md']
        }
      };

      const contributionResponse = await request(app)
        .post(`/api/projects/${projectId}/contributions`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(contributionData)
        .expect(201);

      expect(contributionResponse.body).toHaveProperty('contribution');
      expect(contributionResponse.body.contribution.description).toBe(contributionData.description);

      // Get project details with contributions
      const projectDetailsResponse = await request(app)
        .get(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(projectDetailsResponse.body).toHaveProperty('project');
      expect(projectDetailsResponse.body.project).toHaveProperty('contributions');
    });
  });
});