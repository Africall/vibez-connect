# TODO: Improve M-PESA Integration

- [x] Create src/services/paymentService.ts for API functions (initiateMpesaPayment, checkPaymentStatus)
- [x] Update Checkout.tsx: Add state for M-PESA phone number
- [x] Update Checkout.tsx: Make phone number editable with input field and validation
- [x] Update Checkout.tsx: Modify handlePlaceOrder to initiate M-PESA payment if selected
- [x] Update Checkout.tsx: Add loading state and error handling for payment process
- [x] Update Checkout.tsx: Handle payment response (success/failure) and update UI accordingly
- [x] Test the payment flow and ensure phone number validation works

# TODO: Implement Live Delivery Map

- [x] Create src/types/rider.ts for RiderLocation and DeliveryStatus interfaces
- [x] Update DeliveryMap.tsx: Import RiderLocation type from types/rider.ts
- [x] Update OrderTracking.tsx: Replace map placeholder with DeliveryMap component
- [x] Fix TypeScript errors in DeliveryMap.tsx (Google Maps API types)
- [x] Test the delivery map integration and ensure real-time updates work
