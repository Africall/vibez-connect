# TODO: Add Reject Delivery Button in AdvancedOrdersManagement

<<<<<<< Updated upstream
## Issues Identified
1. **Non-functional Tabs**: Tabs for VIP, Regular, Returning, New show no content when clicked
2. **Privacy Bug**: CustomerDetailPanel shows orders from all vendors instead of filtering by current vendor
3. **Missing Customer Address**: Customer addresses are not displayed in the customer management page
4. **Order Address Issue**: Order delivery addresses may not be correctly associated or displayed

## Tasks
- [x] Fix non-functional tabs in CustomerManagement.tsx by adding proper TabsContent for each segment
- [x] Add vendor filtering to order queries in CustomerDetailPanel.tsx to only show vendor-specific orders
- [x] Add customer address display to CustomerManagement.tsx
- [ ] Verify order delivery addresses are correctly fetched and displayed
- [x] Test the fixes by running the app and verifying functionality
- [x] Verify data privacy and correct segment calculations
=======
- [x] Update getStatusCounts to include 'rejected' status
- [x] Add 'Rejected' tab to TabsList for filtering
- [x] Add "Reject Delivery" button for 'accepted' status orders to set status to 'rejected'
- [x] Update status badge colors to include 'rejected'
>>>>>>> Stashed changes
