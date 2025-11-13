SO i have created some files to help me in simulating the daraja effect. So I have lib/mpesa.ts: Create helpers in a server-side file. 2. lib/api/mpesa/stk/route.ts: Create a Next.js API route to start payment   3. lib/api/mpesa/callback/route.ts: Handle the M-Pesa callback (webhook).
Help me make sure this files are correctly set-up I have also put some things in my .env.

So in the Checkout.tsx I expect you to call my api for the simulation for mpesa stk push payment. The phone number is one we used saved in the user_preferences column mpesa_number. 

You can put console.log to catch the errors we may get.