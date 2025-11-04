<<<<<<< Updated upstream
<<<<<<< Updated upstream
# TODO: Add Reject Delivery Button in AdvancedOrdersManagement
=======
- [x] Update getStatusCounts to include 'rejected' status
- [x] Add 'Rejected' tab to TabsList for filtering
- [x] Add "Reject Delivery" button for 'accepted' status orders to set status to 'rejected'
- [x] Update status badge colors to include 'rejected'
>>>>>>> Stashed changes
=======
# TODO: Add Next Button for Order Preparation Workflow in AdvancedOrdersManagement
>>>>>>> Stashed changes

- [x] Add "Next" button for 'accepted' status orders (changes to 'preparing')
- [x] Add "Next" button for 'preparing' status orders (changes to 'ready')
- [x] Remove "Next" button after order reaches 'ready' status
=======
- [x] Update getStatusCounts to include 'rejected' status
- [x] Add 'Rejected' tab to TabsList for filtering
- [x] Add "Reject Delivery" button for 'accepted' status orders to set status to 'rejected'
- [x] Update status badge colors to include 'rejected'
>>>>>>> Stashed changes
=======
# Estate Registration Simplification & Admin Management Migration

## Current Tasks
- [ ] Modify EstateSignup.tsx to remove personal info collection (step 1)
- [ ] Update EstateSignup.tsx documentation step to only require estate photos
- [ ] Remove service category selection from platform settings (step 5)
- [ ] Adjust EstateSignup.tsx total steps from 6 to 5
- [ ] Update EstateSignup.tsx validation and submission logic
- [ ] Remove EstateDashboard.tsx file entirely
- [ ] Update AdminDashboard.tsx to include estate management tabs (overview, residents, vendors, analytics, profile, settings)
- [ ] Integrate existing estate management components into AdminDashboard.tsx
- [ ] Remove /estate/dashboard route from App.tsx
- [ ] Update RoleRouter.tsx to redirect estate managers to admin dashboard
- [ ] Check database schema for any needed changes due to simplified registration
- [ ] Test simplified signup flow
- [ ] Verify admin estate management functionality
- [ ] Ensure proper routing after changes
>>>>>>> Stashed changes
