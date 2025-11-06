# TODO: Add Missing Vendor Sides (Subcategory Sections) to Customer Category Page

## Current State
- Customer category page ([category].tsx) shows vendors in flat grid with search/filter
- No grouping by subcategories (e.g., Beer, Wine under Liquor Store)
- FoodDrinks2.tsx has the desired grouping behavior

## Tasks
- [ ] Modify fetchVendors function to fetch subcategories for the category
- [ ] Group vendors by their subcategories
- [ ] Update UI to display sections for each subcategory with vendors
- [ ] Handle vendors without subcategories (show in "Other" section)
- [ ] Preserve existing search/filter functionality
- [ ] Test vendor links and product flow

## Files to Edit
- src/pages/categories/[category].tsx

## Followup
- Verify subcategory sections appear correctly
- Test navigation to vendor detail pages
- Ensure product selection and cart flow works
