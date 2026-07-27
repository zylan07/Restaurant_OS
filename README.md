# RestaurantOS 🍽️🤖

**RestaurantOS** is an AI-powered Smart Restaurant Operating System designed as a multi-tenant SaaS platform that digitizes restaurant operations end-to-end. By integrating live kitchen display flows, table configurations, inventory alerts, and conversational AI analytics, the platform unifies owners, kitchen cooks, waiters, cashiers, and customers under a single synchronized workspace.

> [!NOTE]
> RestaurantOS is an enterprise resource management platform and point-of-sale (POS) terminal system. It bridges the communication gap between dining rooms, kitchens, and back-office management.

---

## ⚡ Features & Capabilities

* **Authentication & RBAC**: Direct email registration and secure credential authentication, protected by JSON Web Tokens (JWT) with strict Role-Based Access Control (RBAC).
* **Restaurant Onboarding**: Setup wizard that configures the dining venue profile, address, taxes, currency, and dynamically links it to the owner.
* **Smart Dashboard**: Executive operations board showing live metrics, sales analytics, top menu items, and real-time inventory counts.
* **Order Management**: POS interface for waiters and customers to place orders, check preparation progress, and track operational states.
* **Kitchen Display System (KDS)**: Live prep cards showing kitchen staff active tickets with state progression hooks (`Pending` ➔ `Accepted` ➔ `Preparing` ➔ `Ready` ➔ `Served`).
* **Inventory Management**: Automated inventory monitoring tracks stock levels, computes low stock states, and triggers alerts dynamically.
* **Billing & Payments**: Invoice check generator compiling subtotal, tax, and discount parameters, and recording settlement status.
* **Google Gemini AI Assistant**: Context-aware Chef AI chatbot workspace, health-check audits, inventory risk forecasting, and sales analytics optimization.
* **Socket.IO Synchronization**: Server-emitted real-time events ensuring state changes immediately update floor plans, cook display counters, and waiter notification toasts.

---

## 💡 Problem Statement

Traditional restaurants often struggle with siloed communications:
1. **Paper Ticket Delays**: Hand-written tickets slow down service and result in food preparation errors.
2. **Disconnected Inventory**: Cooks only realize an ingredient is out of stock after a guest orders a dish, leading to lost revenue.
3. **Static Analytics**: Managers review sales trends days or weeks after the fact, preventing proactive menu optimizations.
4. **Poor Seating Management**: Hostesses lack real-time visibility into table billing states, causing slower seating turnover.

RestaurantOS resolves these struggles by replacing paperwork and static tools with a single, real-time, unified operating system, boosting turn times, matching stock levels with menu availability, and providing immediate AI-driven optimization advice.

---

## 📋 User Stories Covered

* 🥉 **Bronze (Core Seating & Profile Setup)**: User registration, secure credentials authentication, owner profile configuration, table layouts designer, and menu categories configuration.
* 🥈 **Silver (Live Service Workflows)**: Waitstaff order placement, real-time KDS preparation cards, chef readiness bumps, waiter pickup notifications, cashier check compilation, and payment recording.
* 🥇 **Gold (Real-Time Floor & Stock Synchronization)**: Live color-coded table occupancy grids, automatic ingredient deduction, low stock warnings, and instant system alerts.
* 💎 **Platinum (Advanced AI intelligence)**: Dynamic Chef Assistant chat workspace, sales performance analytics, ingredient waste reduction tips, and a live restaurant health scoring board.

---

## 🛠️ Technology Stack

* **Frontend**: React 19, Vite, React Router DOM, TailwindCSS, Framer Motion, Recharts, React Hook Form, Zod.
* **Backend**: Node.js, Express, Socket.IO (WebSockets), JSON Web Tokens (JWT), Multer.
* **Database**: MongoDB Atlas, Mongoose ODM.
* **Realtime**: Socket.IO event namespaces & rooms.
* **AI Engine**: Google Gemini 2.5 Flash, `@google/genai` API SDK.
* **Media Storage**: Cloudinary.
* **Deployment**: Served as a unified Express application from a single process.

---

## 🏗️ Monorepo Unified Architecture

```
                       [ Browser Client (React SPA) ]
                                  │   ▲
                     HTTPS API    │   │  Socket.IO
                     Requests     ▼   │  Websocket
                              [ Express Server ]
                                  │   ▲
                     Mongoose     │   │  Generative
                     Queries      ▼   │  Prompts
                           [ MongoDB ] [ Gemini AI ]
```

* **Express Static Hosting**: In production, the Express server statically serves the compiled React application from `client/dist/`.
* **SPA Wildcard Fallback**: Any non-API route (e.g. `/dashboard`, `/orders`) is routed back to `index.html` by the server, enabling seamless browser routing and page refreshes.
* **Single Process Websockets**: Socket.IO runs concurrently on the same HTTP listener port, upgrading browser handshakes seamlessly.

---

## 📁 Folder Structure

```
RestaurantOS/
├── client/                     # React Frontend source
│   ├── dist/                   # Production built client assets
│   ├── src/                    # Components, hooks, context, and state
│   └── package.json            # Client config & dependencies
│
├── server/                     # Express Backend source
│   ├── src/                    # Controllers, models, services, and socket routes
│   └── package.json            # Server config & dependencies
│
├── package.json                # Root package (Monorepo controller)
├── render.yaml                 # One-click Render deployment template
├── .env.example                # Documented configurations example
└── README.md                   # Project documentation
```

---

## ⚙️ Environment Variables

Create `.env` at the project root folder (or inside `/server` for local development):

```env
# 1. Server Listener Configuration
PORT=5001
NODE_ENV=development

# 2. Database Connection (MongoDB Atlas)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/restaurant_os?retryWrites=true&w=majority

# 3. Security (JWT Authentication)
JWT_SECRET=your_64_character_hexadecimal_security_key
JWT_EXPIRES_IN=7d

# 4. Google Gemini AI Config
GEMINI_API_KEY=your_gemini_ai_studio_api_key

# 5. Media Upload Storage (Cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# 6. CORS Development Client Origin
CLIENT_URL=http://localhost:5173
```

---

## 🚀 Installation & Local Development

### 1. Install all dependencies (Root, Client, Server)
```bash
npm install
```

### 2. Run in development mode (Concurrently boots Client + Server)
```bash
npm run dev
```
* Frontend client: `http://localhost:5174` (or next open port)
* Backend server: `http://localhost:5001`

### 3. Compile client build & start production server locally
```bash
npm run build
npm start
```
* Access the unified app on: `http://localhost:5001`

---

## 📦 Production Deployment (Render)

This monorepo is fully prepared to deploy as a **single Render Web Service**:

1. Create a new **Web Service** on Render from your GitHub repository.
2. Configure settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
3. Add the required **Environment Variables** (from the Environment Variables section above).
4. Express will compile the React bundle and serve the entire application statically from the root URL.

---

## 📸 Screen Mockups

* **Login Page**: Credentials-only card layout protecting SaaS dashboards.
* **Interactive Seating Floor Plan**: Seating designer showing Available, Occupied, and Reserved tables.
* **Kitchen Display Board**: Ticket preparation lists sorting orders by delay time.
* **Billing Drawer**: Invoice compilers generating receipts and processing credit card/cash settlements.
* **AI Analysis Terminal**: Conversation chat terminal auditing food cost, waste insights, and sales reports.

---

## 🔮 Roadmap / Future Improvements

* [ ] **Tablet Optimization**: Native-like POS layouts tailored for mobile tablets.
* [ ] **Diner QR Ordering**: Native self-checkout interface for table QR scans using Stripe or UPI.
* [ ] **Off-line Resilience**: Local IndexedDB caching to preserve order writes during internet dropouts.
* [ ] **Multi-language Invoices**: Dynamic localized receipt translation for multi-cultural venues.

---

## 🧑‍🤝‍🧑 Contributors

* **Sathya R V** - *Team Lead / Platform Architect*
* **Sriram prasath V S** - *Platform Architect*
* **Thinakar V** - *Platform Architect*
* **Vigasvel R** - *Platform Architect*

---

## 📄 License

This project is licensed under the MIT License.
