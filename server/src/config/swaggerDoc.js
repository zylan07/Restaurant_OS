/**
 * OpenAPI 3.0 JSDoc Annotations for RestaurantOS Endpoints
 */

/**
 * @openapi
 * /health:
 *   get:
 *     summary: System Health & Monitoring
 *     description: Returns process uptime, database connection status, memory consumption, and application version.
 *     tags:
 *       - Health & Monitoring
 *     security: []
 *     responses:
 *       200:
 *         description: System operational
 */

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Register User Account
 *     tags:
 *       - Authentication
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string, example: 'John Admin' }
 *               email: { type: string, example: 'admin@bistrocentral.com' }
 *               password: { type: string, example: 'securePass123' }
 *               role: { type: string, example: 'Restaurant Admin' }
 *     responses:
 *       201:
 *         description: User registered successfully
 */

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: User Login
 *     tags:
 *       - Authentication
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: 'admin@bistrocentral.com' }
 *               password: { type: string, example: 'securePass123' }
 *     responses:
 *       200:
 *         description: Login successful
 */

/**
 * @openapi
 * /auth/me:
 *   get:
 *     summary: Get Current User Profile
 *     tags:
 *       - Authentication
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 */

/**
 * @openapi
 * /auth/profile:
 *   put:
 *     summary: Update User Profile
 *     tags:
 *       - Authentication
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile updated
 */

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     summary: User Logout
 *     tags:
 *       - Authentication
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 */

/**
 * @openapi
 * /restaurants:
 *   get:
 *     summary: List Restaurants
 *     tags:
 *       - Restaurants
 *     responses:
 *       200:
 *         description: List of restaurants
 *   post:
 *     summary: Create Restaurant Tenant
 *     tags:
 *       - Restaurants
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Restaurant created
 */

/**
 * @openapi
 * /tables:
 *   get:
 *     summary: List Seating Tables
 *     tags:
 *       - Tables
 *     responses:
 *       200:
 *         description: List of tables
 *   post:
 *     summary: Create Table
 *     tags:
 *       - Tables
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Table created
 */

/**
 * @openapi
 * /menu-categories:
 *   get:
 *     summary: List Menu Categories
 *     tags:
 *       - Menu Categories
 *     responses:
 *       200:
 *         description: List of categories
 *   post:
 *     summary: Create Menu Category
 *     tags:
 *       - Menu Categories
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Category created
 */

/**
 * @openapi
 * /menu-items:
 *   get:
 *     summary: List Menu Items
 *     tags:
 *       - Menu Items
 *     responses:
 *       200:
 *         description: List of items
 *   post:
 *     summary: Create Menu Item
 *     tags:
 *       - Menu Items
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Menu item created
 */

/**
 * @openapi
 * /inventory:
 *   get:
 *     summary: List Inventory Stock
 *     tags:
 *       - Inventory
 *     responses:
 *       200:
 *         description: Stock listing
 *   post:
 *     summary: Create Ingredient Stock
 *     tags:
 *       - Inventory
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Inventory item created
 */

/**
 * @openapi
 * /orders:
 *   get:
 *     summary: List Orders
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         description: List of orders
 *   post:
 *     summary: Create Order
 *     tags:
 *       - Orders
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Order created
 */

/**
 * @openapi
 * /reservations:
 *   get:
 *     summary: List Reservations
 *     tags:
 *       - Reservations
 *     responses:
 *       200:
 *         description: List of reservations
 *   post:
 *     summary: Create Table Reservation
 *     tags:
 *       - Reservations
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Reservation created
 */

/**
 * @openapi
 * /bills/generate:
 *   post:
 *     summary: Generate Bill for Order
 *     tags:
 *       - Bills
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Bill generated successfully
 */

/**
 * @openapi
 * /notifications:
 *   get:
 *     summary: Get Notifications
 *     tags:
 *       - Notifications
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User notifications list
 */

/**
 * @openapi
 * /upload/restaurant-logo:
 *   post:
 *     summary: Upload Restaurant Logo
 *     tags:
 *       - Media Uploads
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logo uploaded
 */

/**
 * @openapi
 * /upload/restaurant-cover:
 *   post:
 *     summary: Upload Restaurant Cover Image
 *     tags:
 *       - Media Uploads
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cover image uploaded
 */

/**
 * @openapi
 * /upload/menu-item:
 *   post:
 *     summary: Upload Menu Item Image
 *     tags:
 *       - Media Uploads
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dish image uploaded
 */

/**
 * @openapi
 * /upload/profile:
 *   post:
 *     summary: Upload User Profile Image
 *     tags:
 *       - Media Uploads
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Avatar uploaded
 */

/**
 * @openapi
 * /ai/chat:
 *   post:
 *     summary: AI Restaurant Assistant Chat
 *     tags:
 *       - AI Intelligence (Google Gemini)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: AI assistant reply generated
 */

/**
 * @openapi
 * /ai/recommend-menu:
 *   post:
 *     summary: AI Personalized Menu Recommendations
 *     tags:
 *       - AI Intelligence (Google Gemini)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recommendations generated
 */

/**
 * @openapi
 * /ai/inventory-analysis:
 *   post:
 *     summary: AI Inventory Risk & Restocking Analysis
 *     tags:
 *       - AI Intelligence (Google Gemini)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Inventory AI insights generated
 */

/**
 * @openapi
 * /ai/sales-analysis:
 *   post:
 *     summary: AI Sales & Revenue Insights
 *     tags:
 *       - AI Intelligence (Google Gemini)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sales AI analysis generated
 */

/**
 * @openapi
 * /ai/restaurant-health:
 *   get:
 *     summary: AI Executive Restaurant Health Report
 *     tags:
 *       - AI Intelligence (Google Gemini)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Executive health report generated
 */
