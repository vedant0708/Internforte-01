# TechHub eCommerce Store - Testing Guide

## Quick Start

### Option 1: Direct Browser Open
1. Navigate to: `c:\Users\vdntb\OneDrive\Desktop\FULL STACK WEB DEV\ecommerce-store\`
2. Double-click `index.html`
3. Website opens in your default browser

### Option 2: Using Python (Recommended for Development)
```bash
# Navigate to project folder
cd "c:\Users\vdntb\OneDrive\Desktop\FULL STACK WEB DEV\ecommerce-store"

# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Using Node.js
```bash
# Install http-server globally (one-time)
npm install -g http-server

# Run in project folder
http-server

# Open: http://localhost:8080
```

## Features to Test

### ✅ Homepage & Navigation
- [ ] Page loads with hero section
- [ ] Navigation bar is visible and sticky
- [ ] TechHub logo displays correctly
- [ ] All 12 products load in the grid

### ✅ Product Cards
- [ ] Product images display (SVG graphics)
- [ ] Product names visible
- [ ] Prices shown with discount badges
- [ ] Star ratings display correctly
- [ ] Out of stock items show overlay
- [ ] Hover effects work on cards

### ✅ Category Filtering
- [ ] All Products shows all 12 items
- [ ] Electronics shows 6 products
- [ ] Accessories shows 5 products
- [ ] Clothing shows 2 products
- [ ] Active filter displays selected category
- [ ] Switching categories updates grid immediately

### ✅ Price Range Filtering
- [ ] Set min price to 100
- [ ] Set max price to 200
- [ ] Click Apply - products filter correctly
- [ ] Combine with category filter
- [ ] Clear filters button appears
- [ ] Clear all filters resets everything

### ✅ Stock Filter
- [ ] Check "In Stock Only"
- [ ] Programming Hoodie (out of stock) disappears
- [ ] Only 11 products remain
- [ ] Uncheck to see all products again

### ✅ Sorting
- [ ] Default sort shows products by ID
- [ ] Price Low to High - Wireless Charger ($34.99) first
- [ ] Price High to Low - Smart Watch Ultra ($349.99) first
- [ ] Name A to Z - Blue Light Glasses first
- [ ] Sorting works with active filters

### ✅ Product Modal
- [ ] Click "View Details" on any product
- [ ] Modal opens with product image
- [ ] Product name, category, rating display
- [ ] Price and original price shown
- [ ] Specifications listed in organized format
- [ ] Stock status clear
- [ ] Modal closes with X button
- [ ] Modal closes with Close button
- [ ] Click outside modal closes it

### ✅ Out of Stock Products
- [ ] Programming Hoodie shows "Out of Stock" overlay
- [ ] Button disabled on card
- [ ] Cannot open details modal
- [ ] Filter removes it when "In Stock Only" checked

### ✅ Responsive Design
Desktop (1920px):
- [ ] Sidebar on left, products on right
- [ ] Full grid layout (4-5 columns)

Tablet (768px):
- [ ] Sidebar still visible
- [ ] Products in smaller grid (2-3 columns)

Mobile (480px):
- [ ] Sidebar above main content
- [ ] Products in 2-column grid
- [ ] Navigation simplified
- [ ] All buttons touch-friendly

Mobile (360px):
- [ ] Single column product grid
- [ ] Readable text and buttons

### ✅ Active Filters Display
- [ ] No filter message when no filters active
- [ ] Shows "Category: Electronics | Price: $50 - $150" when filtered
- [ ] Clear All button appears only when filters active
- [ ] Clicking Clear All resets everything

### ✅ No Products Message
- [ ] Set price range $10-20 with Electronics
- [ ] "No products found" message appears
- [ ] Products grid hidden
- [ ] Clear filters to show products again

### ✅ Product Details Page (Optional)
- [ ] Click "View Details" on product
- [ ] Product details page loads (if linking to product.html)
- [ ] All specifications display
- [ ] Related products show
- [ ] Quantity selector works
- [ ] Add to Cart works

### ✅ Data Verification
Count products by category:
- Electronics: Headphones, Smart Watch, Keyboard, SSD, Webcam, USB Hub = 6 ✓
- Accessories: USB Hub, Stand, Charger, Glasses, Lamp = 5 ✓
- Clothing: T-Shirt, Hoodie = 2 ✓

Check sample product details:
- Wireless Headphones Pro: $199.99 (from $249.99) = 20% discount ✓
- Smart Watch Ultra: $349.99 (from $399.99) = 12% discount ✓
- Tech T-Shirt: $24.99 (from $34.99) = 29% discount ✓

### ✅ Visual Checks
- [ ] Colors match design (blue primary, dark navy secondary)
- [ ] Shadows appear on cards and buttons
- [ ] Hover effects smooth and visible
- [ ] Discount badges red and visible
- [ ] Star ratings display correctly
- [ ] Typography is readable

### ✅ Browser Compatibility
Test on:
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### ✅ Performance
- [ ] Page loads quickly
- [ ] Filtering instant
- [ ] Sorting instant
- [ ] No lag on interactions
- [ ] Smooth scrolling

## Troubleshooting

### Products not showing
**Solution:** Check browser console (F12) for JavaScript errors

### Filters not working
**Solution:** 
1. Refresh page
2. Check browser cache cleared
3. Verify product data in script.js

### Modal not opening
**Solution:**
1. Check if product is in stock
2. Verify modal HTML in index.html
3. Check JavaScript console for errors

### Styling not applied
**Solution:**
1. Verify styles.css is in same folder
2. Hard refresh (Ctrl+Shift+R)
3. Check CSS file permissions

### Mobile layout broken
**Solution:**
1. Check viewport meta tag in HTML
2. Test on actual mobile device
3. Use browser DevTools device emulation

## Success Criteria

The eCommerce store is working correctly when:

✅ All 12 products display on homepage
✅ Category filtering works for all 4 categories
✅ Price range filtering applies correctly
✅ Stock filter hides out-of-stock items
✅ Sorting options work (4 sort types)
✅ Product details modal opens and closes
✅ No products message displays when appropriate
✅ Responsive on desktop, tablet, mobile
✅ Navigation smooth and fast
✅ Visual design professional and polished

## File Checklist

Verify all files exist:
- [ ] index.html (2,500+ lines)
- [ ] styles.css (1,200+ lines)
- [ ] script.js (800+ lines)
- [ ] product.html (400+ lines) - Optional
- [ ] README.md (400+ lines)
- [ ] TESTING.md (this file)

## Demo Scenarios

### Scenario 1: Finding Budget Electronics
1. Select "Electronics" category
2. Set max price to $100
3. View USB-C Hub Pro ($79.99)
4. View Portable SSD ($89.99)

### Scenario 2: Browsing All Products
1. Keep "All Products" selected
2. Sort by "Price: Low to High"
3. Browse from cheapest ($24.99) to most expensive ($349.99)

### Scenario 3: Stock Awareness
1. Check "In Stock Only"
2. Programming Hoodie disappears
3. Shows availability clearly

### Scenario 4: Product Discovery
1. View any product details
2. Check specifications
3. Compare ratings and reviews
4. Verify pricing and discounts

---

Happy Testing! 🎉
