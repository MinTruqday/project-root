const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Supplier Product CRUD API',
      version: '1.0.0',
      description: 'API documentation for CRUD operations and authentication'
    },
    components: {
      schemas: {
        Supplier: {
          type: 'object',
          required: ['name', 'address', 'phone'],
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            address: { type: 'string' },
            phone: { type: 'string' }
          }
        },
        Product: {
          type: 'object',
          required: ['name', 'price', 'quantity', 'supplierId'],
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            price: { type: 'number' },
            quantity: { type: 'number' },
            supplierId: { type: 'string' }
          }
        },
        User: {
          type: 'object',
          required: ['username', 'password'],
          properties: {
            _id: { type: 'string' },
            username: { type: 'string' },
            email: { type: 'string' },
            phone: { type: 'string' }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

function setupSwagger(app) {
  const swaggerSpec = swaggerJsdoc(swaggerOptions);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;