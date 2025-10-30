# MtaaLoop Rider Portal Implementation TODO

## Phase 1: Foundation Setup
- [ ] Create .env.example with all required environment variables
- [ ] Create src/config/env.ts for environment validation
- [ ] Create src/config/featureFlags.ts with feature flags
- [ ] Install any missing dependencies (check for zustand, react-query, etc.)

## Phase 2: Database Schema
- [ ] Create comprehensive SQL migration for all rider tables
- [ ] Add proper indexes and RLS policies
- [ ] Update Supabase types (regenerate types.ts)

## Phase 3: Core Infrastructure
- [ ] Create src/lib/supabaseClient.ts
- [ ] Create src/lib/api/ directory with typed API functions
- [ ] Create src/store/riderStore.ts (Zustand store)
- [ ] Create src/utils/format.ts, maps.ts, and other utilities

## Phase 4: GPS & Location Tracking
- [ ] Implement useLocationTracking hook with Geolocation API
- [ ] Add background location tracking via Service Worker
- [ ] Create location logging to rider_location_log table

## Phase 5: Dashboard Enhancements
- [x] Wire online toggle to rider_status updates (basic implementation)
- [x] Add system status (battery, network, storage) display
- [x] Implement today's performance metrics and charts
- [x] Add location tracking status display
- [x] Create earnings dashboard with weekly charts

## Phase 6: Delivery Management Overhaul
- [ ] Implement delivery offers feed with real-time subscriptions
- [ ] Add accept/decline logic with atomic operations
- [ ] Implement full delivery flow (pickup → enroute → delivered)
- [ ] Add verification methods (code, QR, photo, e-signature)

## Phase 7: Earnings & Analytics
- [ ] Create earnings dashboard with weekly charts
- [ ] Implement goals system (rider_goals table)
- [ ] Add referral system (rider_referrals table)
- [ ] Create achievements system (rider_achievements table)

## Phase 8: Wallet & Payouts
- [ ] Implement wallet balance display
- [ ] Add transaction history
- [ ] Create MPesa withdrawal flow
- [ ] Add payout tracking

## Phase 9: Zones & Performance
- [ ] Create zone heatmap with Google Maps integration
- [ ] Add zone demand data from zone_snapshot
- [ ] Implement performance analytics and ratings

## Phase 10: Settings & Preferences
- [ ] Create comprehensive settings page
- [ ] Implement vehicle management (rider_vehicle tables)
- [ ] Add notification preferences
- [ ] Create privacy and data export features

## Phase 11: Edge Functions
- [ ] Create mpesa_withdraw edge function
- [ ] Create zone_demand_stream edge function
- [ ] Create sos_alert edge function

## Phase 12: Routing & Navigation
- [ ] Add missing routes to App.tsx
- [ ] Create placeholder pages for new routes
- [ ] Update navigation components

## Phase 13: Testing
- [ ] Unit tests for utilities and calculations
- [ ] Integration tests for critical flows
- [ ] Add MSW for API mocking

## Phase 14: Documentation & Polish
- [ ] Update README.md with setup instructions
- [ ] Add known limitations and TODOs
- [ ] Final security and performance review

## Phase 15: Final Testing & Deployment
- [ ] End-to-end testing of all features
- [ ] Verify RLS policies work correctly
- [ ] Performance optimization and cleanup
