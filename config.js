// ============================================================================
// 🛠️ RESTAURANT CONFIGURATION FILE
// Edit the values below to customize this system for your own restaurant!
// ============================================================================

const CONFIG = {
  // 1. Restaurant Branding
  RESTAURANT_NAME: "🍔 TastyBites",
  TAGLINE: "Scan • Select • Instant Counter Order",
  CURRENCY: "₹", // Change to "$", "€", "£", "₹", etc.

  // 2. Google Sheet Web App URL (Leave as "" to run in Demo Mode)
  GOOGLE_SCRIPT_URL: "",

  // 3. Counter Admin PIN (Protects End-of-Day Reset from customers)
  COUNTER_PIN: "1234",

  // 4. Fallback Demo Menu (Used automatically if GOOGLE_SCRIPT_URL is empty)
  DEMO_MENU: [
    { id: 1, name: "Classic Cheese Burger", category: "Mains", price: 150 },
    { id: 2, name: "Margherita Pizza", category: "Mains", price: 250 },
    { id: 3, name: "Crispy Peri-Peri Fries", category: "Sides", price: 90 },
    { id: 4, name: "Chicken Wings (6 Pcs)", category: "Sides", price: 180 },
    { id: 5, name: "Cold Coffee with Ice Cream", category: "Drinks", price: 110 },
    { id: 6, name: "Fresh Lime Soda", category: "Drinks", price: 60 }
  ]
};
