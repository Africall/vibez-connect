# Safaricom Daraja STK Push Implementation Plan

This document outlines the steps required to implement the Safaricom Daraja STK push functionality for M-PESA payments. This involves creating a backend endpoint to securely communicate with the Daraja API.

## Why a Backend is Necessary

Directly calling the Daraja API from the frontend (your React application) is not secure. It would expose your API credentials (Consumer Key and Consumer Secret) to anyone inspecting the website's code. Therefore, we need a backend server to act as a secure intermediary.

## High-Level Plan

1.  **Set up a simple backend server.** We'll use Node.js with Express for this, as it's quick to set up.
2.  **Create a new API endpoint** on this server (e.g., `/api/payments/initiate-mpesa`).
3.  **Implement the Daraja API logic** within this endpoint to handle the STK push request.
4.  **Deploy the backend server** so it's accessible online.
5.  **Update your frontend** (`paymentService.ts`) to call this new backend endpoint instead of a simulated one.

## Step-by-Step Guide

### 1. Backend Setup (Node.js & Express)

You will need to create a new directory for your backend server. Inside this directory, you will:

-   Initialize a new Node.js project: `npm init -y`
-   Install necessary packages: `npm install express axios moment cors dotenv`
    -   `express`: Web server framework.
    -   `axios`: To make HTTP requests to the Daraja API.
    -   `moment`: To format timestamps for the Daraja API.
    -   `cors`: To allow requests from your frontend.
    -   `dotenv`: To manage your Daraja API credentials securely.

### 2. Create the Backend Server File

Create a file named `index.js` (or `server.js`) and set up a basic Express server:

```javascript
const express = require('express');
const cors = require('cors');
const moment = require('moment');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3001;

// Endpoint to initiate M-PESA STK Push
app.post('/api/payments/initiate-mpesa', async (req, res) => {
    // Daraja API logic will go here
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### 3. Implement the Daraja STK Push Logic

Inside the `/api/payments/initiate-mpesa` endpoint, you will need to:

-   **Get Daraja API credentials** from environment variables (`.env` file).
-   **Generate an access token** by calling the Daraja `/oauth/v1/generate?grant_type=client_credentials` endpoint.
-   **Format the STK push request body** with the required parameters (BusinessShortCode, Password, Timestamp, TransactionType, Amount, PartyA, PartyB, PhoneNumber, CallBackURL, AccountReference, TransactionDesc).
-   **Generate the password**: This is a base64 encoded string of `BusinessShortCode + Passkey + Timestamp`.
-   **Call the Daraja STK push endpoint**: `/mpesa/stkpush/v1/processrequest`.
-   **Send a response back to your frontend**: Let it know if the request was successfully sent to Daraja.

### 4. Environment Variables (`.env` file)

Create a `.env` file in your backend directory to store your credentials securely:

```
DARAJA_CONSUMER_KEY=your_consumer_key
DARAJA_CONSUMER_SECRET=your_consumer_secret
DARAJA_BUSINESS_SHORT_CODE=your_short_code
DARAJA_PASSKEY=your_passkey
DARAJA_CALLBACK_URL=https://your-deployed-backend.com/api/payments/callback
```

### 5. Deploy Your Backend

You will need to deploy this Node.js server to a hosting service like Heroku, Vercel, or Render so that it has a public URL. This is necessary for the Daraja API to send a callback to your `DARAJA_CALLBACK_URL`.

### 6. Update Your Frontend

Finally, in `src/services/paymentService.ts`, make sure the `VITE_API_BASE_URL` in your frontend's `.env` file points to your deployed backend's URL.

```
VITE_API_BASE_URL=https://your-deployed-backend.com
```

And disable demo mode:

```
VITE_DEMO_PAYMENT_MODE=false
```

This plan provides a complete roadmap for what you need to build on the backend to support the Daraja STK push.
