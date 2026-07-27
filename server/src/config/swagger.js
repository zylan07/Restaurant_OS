import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'RestaurantOS API Documentation',
      version: '1.0.0',
      description:
        'RESTful API Documentation for RestaurantOS — An AI-Powered Smart Restaurant Operating System SaaS Platform.',
      contact: {
        name: 'RestaurantOS Engineering Team',
        email: 'api@restaurantos.io',
      },
    },
    servers: [
      {
        url: 'http://localhost:5001/api/v1',
        description: 'Local Development Server (v1)',
      },
      {
        url: 'https://api.restaurantos.io/api/v1',
        description: 'Production Server (v1)',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT authorization token in the format: Bearer <JWT_TOKEN>',
        },
      },
      schemas: {
        ApiResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            message: { type: 'string', example: 'Operation completed successfully' },
            data: { type: 'object', nullable: true },
          },
        },
        ApiError: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'fail' },
            message: { type: 'string', example: 'Resource not found or invalid input' },
          },
        },
        ValidationError: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'fail' },
            message: { type: 'string', example: 'Validation Error' },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  msg: { type: 'string', example: 'Valid email address is required' },
                  param: { type: 'string', example: 'email' },
                  location: { type: 'string', example: 'body' },
                },
              },
            },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345678' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', example: 'john.doe@restaurant.com' },
            role: {
              type: 'string',
              enum: ['Super Admin', 'Restaurant Admin', 'Kitchen', 'Waiter', 'Cashier', 'Customer'],
              example: 'Restaurant Admin',
            },
            phone: { type: 'string', example: '+1234567890' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679', nullable: true },
            avatar: { type: 'string', example: 'https://cdn.restaurantos.io/avatars/user.png' },
            isActive: { type: 'boolean', example: true },
            createdAt: { type: 'string', example: '2026-07-25T10:00:00.000Z' },
            updatedAt: { type: 'string', example: '2026-07-25T10:00:00.000Z' },
          },
        },
        Restaurant: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            name: { type: 'string', example: 'Bistro Central' },
            slug: { type: 'string', example: 'bistro-central' },
            email: { type: 'string', example: 'contact@bistrocentral.com' },
            phone: { type: 'string', example: '+1987654321' },
            currency: { type: 'string', example: 'USD' },
            taxPercentage: { type: 'number', example: 8.5 },
            isActive: { type: 'boolean', example: true },
            createdAt: { type: 'string', example: '2026-07-25T10:00:00.000Z' },
          },
        },
        Table: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345680' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            tableNumber: { type: 'string', example: 'T-12' },
            capacity: { type: 'integer', example: 4 },
            floor: { type: 'string', example: 'Main Dining Hall' },
            status: {
              type: 'string',
              enum: ['Available', 'Occupied', 'Reserved', 'Maintenance'],
              example: 'Available',
            },
            qrCodeUrl: { type: 'string', example: 'https://cdn.restaurantos.io/qr/t-12.png' },
            currentOrder: { type: 'string', nullable: true, example: null },
          },
        },
        MenuCategory: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345681' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            name: { type: 'string', example: 'Appetizers' },
            description: { type: 'string', example: 'Starters and small plates' },
            displayOrder: { type: 'integer', example: 1 },
            isActive: { type: 'boolean', example: true },
          },
        },
        MenuItem: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345682' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            category: { type: 'string', example: '6793c12a8b9f1d0012345681' },
            name: { type: 'string', example: 'Truffle Parmesan Fries' },
            description: { type: 'string', example: 'Crispy fries tossed in white truffle oil and grated parmesan cheese' },
            price: { type: 'number', example: 12.99 },
            image: { type: 'string', example: 'https://cdn.restaurantos.io/dishes/fries.jpg' },
            isAvailable: { type: 'boolean', example: true },
            preparationTime: { type: 'integer', example: 12 },
            ingredients: { type: 'array', items: { type: 'string' }, example: ['Potatoes', 'Truffle Oil', 'Parmesan'] },
          },
        },
        InventoryItem: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345683' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            ingredientName: { type: 'string', example: 'Parmesan Cheese' },
            quantity: { type: 'number', example: 15.5 },
            unit: { type: 'string', example: 'kg' },
            minimumStock: { type: 'number', example: 5.0 },
            currentStatus: {
              type: 'string',
              enum: ['Available', 'Low Stock', 'Out Of Stock'],
              example: 'Available',
            },
          },
        },
        Order: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345684' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            table: { type: 'string', example: '6793c12a8b9f1d0012345680' },
            customer: { type: 'string', example: '6793c12a8b9f1d0012345678' },
            waiter: { type: 'string', example: '6793c12a8b9f1d0012345688' },
            orderedItems: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  menuItem: { type: 'string', example: '6793c12a8b9f1d0012345682' },
                  name: { type: 'string', example: 'Truffle Parmesan Fries' },
                  quantity: { type: 'integer', example: 2 },
                  price: { type: 'number', example: 12.99 },
                  notes: { type: 'string', example: 'Extra crispy' },
                },
              },
            },
            totalAmount: { type: 'number', example: 25.98 },
            status: {
              type: 'string',
              enum: ['Pending', 'Accepted', 'Preparing', 'Ready', 'Completed', 'Cancelled'],
              example: 'Pending',
            },
            paymentStatus: {
              type: 'string',
              enum: ['Unpaid', 'Paid', 'Refunded'],
              example: 'Unpaid',
            },
          },
        },
        Reservation: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345685' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            customer: { type: 'string', example: '6793c12a8b9f1d0012345678' },
            table: { type: 'string', example: '6793c12a8b9f1d0012345680' },
            reservationTime: { type: 'string', example: '2026-07-26T19:00:00.000Z' },
            guests: { type: 'integer', example: 4 },
            status: {
              type: 'string',
              enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
              example: 'Confirmed',
            },
            specialRequests: { type: 'string', example: 'Window seating preferred' },
          },
        },
        Bill: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345686' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            order: { type: 'string', example: '6793c12a8b9f1d0012345684' },
            subtotal: { type: 'number', example: 25.98 },
            tax: { type: 'number', example: 2.21 },
            discount: { type: 'number', example: 0.0 },
            finalAmount: { type: 'number', example: 28.19 },
            paymentMethod: {
              type: 'string',
              enum: ['Cash', 'Card', 'UPI', 'Net Banking'],
              example: 'Card',
            },
            paymentStatus: {
              type: 'string',
              enum: ['Unpaid', 'Paid', 'Refunded'],
              example: 'Paid',
            },
          },
        },
        Notification: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '6793c12a8b9f1d0012345687' },
            restaurant: { type: 'string', example: '6793c12a8b9f1d0012345679' },
            receiver: { type: 'string', example: '6793c12a8b9f1d0012345678' },
            title: { type: 'string', example: 'Order Ready' },
            message: { type: 'string', example: 'Order #345684 is READY for pickup!' },
            isRead: { type: 'boolean', example: false },
            type: {
              type: 'string',
              enum: ['ORDER_UPDATE', 'KITCHEN_ALERT', 'CALL_WAITER', 'RESERVATION', 'SYSTEM'],
              example: 'ORDER_UPDATE',
            },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.js', './src/config/swaggerDoc.js'],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export const setupSwagger = (app) => {
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'RestaurantOS API Docs',
    customCss: '.swagger-ui .topbar { display: none }',
  }));

  app.get('/api/docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
};
