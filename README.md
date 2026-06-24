# Canteen Food Order System - Backend API

A professional, clean, and scalable backend API for a Canteen Food Order System. Built with Node.js, Express, and TypeScript using the MVC (Model-View-Controller) architecture.

## Tech Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **TypeScript**: Static typing
- **Storage**: Local JSON files (in-memory simulation)

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Create a \`.env\` file in the root folder and add:
   ```env
   PORT=3000
   NODE_ENV=development
   ```

3. **Run the Server:**
   ```bash
   npm run dev
   ```
   The server will start at \`http://localhost:3000\`.

## API Endpoints

### 1. Menu APIs
- \`GET /api/menu\` - Get all food items
- \`GET /api/menu/:id\` - Get a specific food item
- \`POST /api/menu\` - Add a completely new food item
- \`PUT /api/menu/:id\` - Update food details
- \`DELETE /api/menu/:id\` - Delete a food item

### 2. Cart APIs
- \`GET /api/cart?userId={id}\` - Get current cart for user
- \`POST /api/cart\` - Add an item to the cart
- \`DELETE /api/cart/item/:itemId?userId={id}\` - Remove item from cart
- \`DELETE /api/cart?userId={id}\` - Empty the current cart

### 3. Order APIs
- \`POST /api/orders\` - Place an order using items from the user's cart
- \`GET /api/orders\` - Retrieve all orders
- \`GET /api/orders/:id\` - Check specific order details
- \`PUT /api/orders/:id/status\` - Update the preparation status of an order

### 4. Payment APIs
- \`POST /api/payments/request\` - Request payment for an order
- \`POST /api/payments/:id/confirm\` - Confirm a pending payment
- \`POST /api/payments/:id/fail\` - Mark payment as failed
- \`GET /api/payments/order/:orderId\` - Retrieve payments mapping to an order

## Testing with Postman
All endpoints return a standard JSON response formatting:
```json
{
  "success": true,
  "message": "Action successful",
  "data": { ... }
}
```
Use the Postman environment to connect to \`localhost:3000\` and hit the desired endpoints above.
