# Project Documentation: Accessories Adda

## 1. 🎯 Project Overview

**Project Name:** Accessories Adda  
**Tagline:** *Your One-Stop Destination for Premium Tech Accessories*

### What it does
Accessories Adda is a fully functional e-commerce platform designed specifically for tech enthusiasts and casual users. It provides a seamless shopping experience for mobile and computer accessories, featuring a modern UI, secure authentication, and real-time order tracking.

### Target Users
- Students and professionals looking for quality tech accessories.
- Gift shoppers looking for trending gadgets.
- Mobile and PC users who want verified, high-quality add-ons.

### Purpose and Goals
The primary goal is to provide a reliable, fast, and secure online store that simplifies the process of finding and purchasing premium accessories. It aims to bridge the gap between high-end accessories and affordable pricing with a user-friendly interface.

### Project Type
**Full Stack Web Application** (MERN-inspired with Firebase Integration)

---

## 2. 💻 Complete Tech Stack

### Frontend
- **React.js (v19)**: Core framework for building the user interface.
- **Vite (v7)**: Fast build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for modern, responsive styling.
- **Framer Motion**: Used for smooth animations and transitions (e.g., brand marquee).
- **Lucide React**: Modern icon set for UI elements.
- **React Router Dom (v7)**: Handles client-side routing and navigation.
- **Axios**: Promised-based HTTP client for API communication.
- **React Google Recaptcha**: Security layer for signup and login forms.

### Backend
- **Node.js**: JavaScript runtime environment for the server.
- **Express.js (v5)**: Web framework for building the RESTful API.
- **Mongoose**: ODM for MongoDB validation and connectivity.
- **JWT (JSON Web Token)**: Used for session management in hybrid modes.
- **Nodemailer**: Handles sending OTP emails to users via SMTP.
- **Bcryptjs**: Used for password hashing and security.
- **Helmet & Express-Rate-Limit**: Backend security middleware for header protection and DoS prevention.

### Third-Party Services
- **Firebase Authentication**: Manages secure user login and signup.
- **Firebase Firestore**: Real-time NoSQL database for User Profiles, OTPs, and Orders.
- **Razorpay**: Integrated payment gateway for UPI, Card, and Netbanking payments.
- **Cloudinary**: Used for hosting and delivering product and user profile images.
- **SMTP (Gmail)**: Used for sending transactional OTP emails.

### Development Tools
- **Code Editor**: VS Code (recommended).
- **Version Control**: Git & GitHub.
- **Package Manager**: NPM (Node Package Manager).
- **Dev Tools**: Vite Dev Server, Nodemailer Test, Firebase Console.

---

## 3. 🏗️ System Architecture

### Communication Flow
1. **Auth & Profile**: The React frontend communicates directly with **Firebase SDK** for Authentication and Firestore (User Profile/OTP storage).
2. **Catalog & Search**: Products are currently managed via a high-performance **Local Data System** (`src/data/products.js`) for instant loading.
3. **Orders & Payments**: The frontend makes secure requests to the **Express Backend** to initiate Razorpay payments and send OTP emails.
4. **Emails**: The Backend uses **Nodemailer** to trigger SMTP signals for account verification.

### Architecture Diagram
```text
      [ User Browser ]
             │
      (React + Vite) — localhost:5173
             │
    ┌────────┴──────────────┐
    ▼                       ▼
[ Firebase ]         [ Node.js Backend ] — localhost:5000
 (Auth, Firestore)          │       │
    │       │               ▼       ▼
    │       │         [ Razorpay ] [ SMTP Server ]
    │       │          (Payments)   (OTP Emails)
    ▼       ▼
[ Firestore Collections ]
(Users, OTPs, Orders)
```

---

## 4. 📁 Project Structure

```text
accessories-adda/
├── src/
│   ├── components/       # Reusable UI parts (Navbar, Footer, ProductCard)
│   ├── pages/            # Page-level components (Home, Shop, Checkout, Profile)
│   ├── services/         # Logic for Firebase, API calls, and product fetching
│   ├── context/          # Global state (AuthContext, CartContext)
│   ├── data/             # Static product and blog data (optimized for speed)
│   ├── assets/           # Images, icons, and fonts
│   └── styles/           # CSS and Tailwind configuration
├── server/
│   ├── controllers/      # Request handlers for payments and auth
│   ├── routes/           # API path definitions (/api/auth, /api/razorpay)
│   ├── middleware/       # Auth guards and security checks
│   ├── models/           # MongoDB schemas (Hybrid/Legacy support)
│   └── index.js          # Server entry point
├── public/               # Static public assets
└── firebase.json         # Firebase project configuration
```

---

## 5. ✅ Complete Features List

### User Features
- **Secure Authentication**: Signup and Login with Firebase Auth.
- **OTP Verification**: 6-digit email OTP for account validation.
- **CAPTCHA Protection**: Google Recaptcha on Auth forms to prevent bots.
- **Profile Management**: Five-tab dashboard (Overview, Orders, Addresses, Wishlist, Settings).
- **Session Persistence**: Automatic login using Firebase `onAuthStateChanged`.

### Product Features
- **Smart Listing**: Filterable product grid by Category and Brand.
- **Dynamic Search**: Real-time keyword search across all products.
- **Brand Marquee**: Smooth infinite-scroll brand showcase on homepage.
- **Product Details**: Deep-dive view with multi-image support and specifications.

### Cart & Payment Features
- **Persistent Cart**: Items stay in cart across sessions.
- **Razorpay Integration**: Supports UPI, Cards, and Netbanking.
- **Cash on Delivery (COD)**: Alternate payment option with order tracking.
- **Success Handling**: Dedicated redirection and order summary after payment.

### Blog Features
- **Content Hub**: Engaging articles from multiple authors.
- **Author Profiles**: Individual author branding (Soham, Harshavardhan, Mayur, Ayush).
- **Categories**: Blogs organized by Style, Tech, and Customer Experience.

---

## 6. 🔄 Complete User Flow

### New User Flow
1. **Land on Homepage**: View trending products and brand marquee.
2. **Browse**: Search or filter products in the Shop.
3. **Signup**: Fill form + Solve CAPTCHA.
4. **OTP**: Receive unique code via email -> Enter on website.
5. **Account Created**: Firestore profile initialized + Automatic Login.
6. **Checkout**: Add items -> Fill Shipping details.
7. **Payment**: Choose Razorpay or COD -> Confirm.
8. **Success**: View order summary and estimated delivery.

### Returning User Flow
**Login** (Email/Pass) → **Shop** → **Cart** → **Checkout** → **Order History** (Profile).

---

## 7. 🗄️ Database Schema

### Firestore (Primary)
**Collection: `users`**
- `uid`: String (Firebase Unique ID)
- `email`: String
- `name`: String
- `isVerified`: Boolean
- `isAdmin`: Boolean
- `createdAt/updatedAt`: Timestamp

**Collection: `otps`**
- `email`: String
- `otp`: String (6 digits)
- `expiresAt`: Timestamp (10-min expiry)
- `attempts`: Number (Max 5)

**Collection: `orders`**
- `userId`: String (UID)
- `id`: String (Short ID e.g., ORD-123456)
- `items`: Array (Objects: name, price, qty, image)
- `total`: Number
- `shippingAddress`: String
- `paymentMethod`: String
- `status`: String (Pending/Processing/Delivered)

---

## 8. 🔐 Security Features

- **Text CAPTCHA**: Prevents brute-force and automated bot signups.
- **Firebase Auth**: Industry-standard secure authentication.
- **JWT Middleware**: Backend authorization that verifies Firebase Tokens.
- **Firestore Rules**: Granular permissions (Users can only read/write their own data).
- **Environment Variables**: API keys and secrets stored securely in `.env`.
- **Helmet**: Shields the server from common web vulnerabilities.
- **Express-Rate-Limit**: Prevents API abuse by limiting requests per IP.

---

## 9. ⚠️ Challenges & Solutions

**Challenge:** OTP emails not reaching inbox after hosting attempts.  
**Cause:** Localhost not added to Firebase Authorized Domains and SMTP port block.  
**Solution:** Added `localhost` to Firebase Auth settings and switched to Port 587 (TLS).

**Challenge:** Authorization failing during payment on localhost.  
**Cause:** Backend was looking for old JWT tokens while Frontend sent Firebase tokens.  
**Solution:** Rewrote `authMiddleware.js` to cross-verify both JWT and Firebase ID tokens.

**Challenge:** High latency when fetching 100+ products from a remote database.  
**Cause:** Sequential database queries slowed down the shop page.  
**Solution:** Implemented a **Hybrid Catalog** using optimized static JS files for the storefront while keeping orders in Firestore.

---

## 10. 📊 API Endpoints Documentation

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/send-otp` | Sends OTP to user email via SMTP | No |
| **GET** | `/api/razorpay/key` | Fetches Razorpay Public Key | No |
| **POST** | `/api/razorpay/create-order` | Creates a Razorpay Order ID | **Yes** |
| **POST** | `/api/razorpay/verify-payment` | Validates Razorpay Signature | **Yes** |
| **GET** | `/api/orders` | Fetches user order history | **Yes** |

---

## 11. 🚀 How to Run the Project

### Prerequisites
1.  **Node.js**: (LTS version recommended)
2.  **Firebase Account**: Project with Auth & Firestore enabled.
3.  **Razorpay Dashboard**: Test API keys.

### Steps
1.  **Clone the Repo**: `git clone [repository-url]`
2.  **Install Frontend**: `npm install` (in root)
3.  **Install Backend**: `cd server && npm install`
4.  **Enviroment Setup**: Create `.env` in root with Firebase keys + `server/.env` with Razorpay & SMTP keys.
5.  **Run Server**: `npm run dev` (in server folder)
6.  **Run Frontend**: `npm run dev` (in root folder)
7.  **Open Browser**: Visit `http://localhost:5173`

---

## 12. 🔮 Future Scope

- **Admin Dashboard**: Real-time inventory and sales analytics.
- **Mobile App**: Native Android/iOS version using React Native.
- **AI Recommendations**: Personalized product suggestions based on user behavior.
- **Reviews & Ratings**: Live customer feedback on product pages.
- **Progressive Web App (PWA)**: Offline support and mobile installation.

---

## 13. 👥 Project Credits

- **College**: Amrutvahini College Of Engineering Sangamner
- **Department**: Department Of Information Technology
- **Blog Authors**: Soham Zoting, Harshavardhan Shidore, Mayur Unde, Ayush Magar.
- **Project Goal**: Demonstrating modern full-stack development using React, Node.js, and Firebase.

### Project Summary for Presentations
*Accessories Adda is a high-performance e-commerce solution built with the MERN stack architecture augmented by Google Firebase. It features a secure OTP-based authentication system, integrated Razorpay payments, and a responsive design. The project focuses on scalability and security, providing a premium shopping experience for tech accessories.*

### 5 Key Points for Presentation Slides
1.  **Triple-Layer Security**: Recaptcha + Firebase Auth + JWT Backend verification.
2.  **Hybrid Architecture**: Combines localized catalog speed with Firestore real-time persistence.
3.  **Seamless Payments**: Integrated Razorpay gateway supporting UPI and card payments.
4.  **Modern UI/UX**: Built with React 19 and Tailwind CSS for a professional, responsive look.
5.  **Student-Led Innovation**: Focused on solving real-world challenges in e-commerce flow and deployment.
