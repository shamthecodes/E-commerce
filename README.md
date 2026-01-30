# React E-Commerce Application

This is a simple E-Commerce web application built using **React JS** as part of a technical assessment.  
The project demonstrates core React concepts such as component-based architecture, routing, state management, reusability, and basic user interaction without using any backend services.

---

## Features

### Product Listing

- Displays a list of products using mock JSON data
- Product details include image, name, price, and description
- Search functionality to filter products by name
- Refresh option to reset the product list
- Add to Cart functionality

### Cart Management

- View added products in the cart
- Displays total number of items
- Clear Cart option
- Purchase option to proceed with order
- Automatically redirects to Products page if cart is empty

### Address Management

- Add delivery address with input validation
- Edit and delete saved addresses
- Address data stored using localStorage
- If an address already exists, user can place order directly without re-entering address

### Order Confirmation

- Redirects to a Thank You page after placing an order
- Displays a confirmation message for successful order placement

### Shopping List

- Simple shopping list / notes feature
- Add items to the list
- Data persists using localStorage

### Routing & Navigation

- Implemented using React Router
- Includes a custom 404 Page Not Found for invalid routes

### Reusable Components

- Reusable Button component for consistent styling
- Reusable ProductCard component used in multiple pages

---

## Technologies Used

- React JS (Create React App)
- React Router DOM
- JavaScript (ES6)
- HTML & CSS
- Browser localStorage
- GitHub

No backend, database, or UI frameworks were used.

---

## Folder Structure

---

## Installation & Setup

### Prerequisites

- Node.js (v18+ recommended)
- npm (v9+)

### Steps to Run the Project

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd e-commerce

# Install dependencies
npm install

# Start the development server
npm start
```

<!-- http://localhost:3000 -->
