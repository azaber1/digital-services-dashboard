export const openApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'SSA Digital Services Demo API',
    version: '1.0.0',
    description:
      'Demo API for a claims and benefits management dashboard, showcasing Node.js, Express, JWT auth, and AI-style analytics.'
  },
  servers: [{ url: 'http://localhost:4000' }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/health': {
      get: {
        summary: 'Health check',
        responses: {
          200: {
            description: 'Service is healthy'
          }
        }
      }
    },
    '/api/auth/login': {
      post: {
        summary: 'Login and get JWT',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string' },
                  password: { type: 'string' }
                },
                required: ['email', 'password']
              }
            }
          }
        },
        responses: {
          200: { description: 'Successful login' },
          401: { description: 'Invalid credentials' }
        }
      }
    },
    '/api/cases': {
      get: {
        summary: 'List all cases',
        responses: {
          200: { description: 'List of cases' }
        }
      }
    },
    '/api/cases/{id}': {
      get: {
        summary: 'Get a single case',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' }
          }
        ],
        responses: {
          200: { description: 'Case details' },
          404: { description: 'Case not found' }
        }
      }
    },
    '/api/cases/{id}/status': {
      patch: {
        summary: 'Update case status (supervisor only)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'string' }
                },
                required: ['status']
              }
            }
          }
        },
        responses: {
          200: { description: 'Updated case' },
          403: { description: 'Forbidden' },
          404: { description: 'Not found' }
        }
      }
    },
    '/api/analytics/prioritized-cases': {
      get: {
        summary: 'Get AI-prioritized cases',
        responses: {
          200: { description: 'Prioritized list of cases' }
        }
      }
    }
  }
};

