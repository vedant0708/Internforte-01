# TechHub - eCommerce Product Listing Website

A fully functional eCommerce product listing website built with vanilla HTML, CSS, and JavaScript. This project demonstrates core web development concepts including dynamic data handling, filtering, sorting, and responsive design.

## 📋 Project Features

### ✨ Core Features Implemented

1. **Product Categories**
   - Electronics (laptops, headphones, smartwatches, keyboards, SSDs, webcams)
   - Clothing (tech t-shirts, hoodies)
   - Accessories (USB hubs, stands, wireless chargers, blue light glasses, desk lamps)
   - Display categories with product count

2. **Product Listing**
   - Responsive grid layout for product display
   - Product thumbnails with generated SVG images
   - Product names, prices, and ratings
   - Discount badges showing percentage savings
   - Stock status indicators

3. **Advanced Filtering**
   - **Category Filter**: Filter products by category (All, Electronics, Accessories, Clothing)
   - **Price Range Filter**: Set minimum and maximum price filters
   - **Stock Status Filter**: Show only in-stock items
   - Real-time filter updates with dynamic product grid refresh
   - Active filters display showing current filter state
   - Clear All Filters button for quick reset

4. **Sorting Options**
   - Default (by product ID)
   - Price: Low to High
   - Price: High to Low
   - Name: A to Z
   - Applies to filtered results

5. **Product Details Modal**
   - Comprehensive product information display
   - Product image, name, category, and rating
   - Detailed specifications displayed in organized format
   - Stock status
   - Original price with discount percentage
   - Current price
   - Close modal functionality

6. **Responsive Design**
   - Desktop (1200px+): Full sidebar layout
   - Tablet (768px-1199px): Flexible grid layout
   - Mobile (480px-767px): Single column layout with 2-column product grid
   - Ultra-mobile (< 360px): Single column product grid
   - Touch-friendly buttons and inputs
   - Optimized typography for all screen sizes

7. **User Interface**
   - Modern color scheme with CSS variables
   - Smooth animations and transitions
   - Professional styling with shadows and gradients
   - Navigation bar with sticky positioning
   - Hero section with welcome message
   - Footer with copyright information

## 📁 Project Structure

```
ecommerce-store/
├── index.html          # Main HTML file
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code, Sublime Text, etc.)

### Installation

1. **Clone or Download the Project**
   ```bash
   # If using git
   git clone <repository-url>
   cd ecommerce-store
   ```

2. **Open in Browser**
   - Double-click `index.html` to open locally, or
   - Use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (http-server)
     npx http-server
     ```
   - Navigate to `http://localhost:8000` in your browser

## 💻 How to Use

### Browsing Products
1. View all products on the homepage
2. Products are displayed in a responsive grid
3. Each product card shows name, price, rating, and availability

### Filtering Products

**By Category:**
- Click on category radio buttons in the left sidebar
- Options: All Products, Electronics, Accessories, Clothing

**By Price Range:**
1. Enter minimum price in the "Min" field
2. Enter maximum price in the "Max" field
3. Click "Apply" button
4. Grid updates to show only products in the price range

**By Stock Status:**
- Check "In Stock Only" to filter out unavailable products

### Sorting Products
1. Use the "Sort by" dropdown in the top right
2. Choose sorting option:
   - Default (product order)
   - Price: Low to High
   - Price: High to Low
   - Name: A to Z

### Viewing Product Details
1. Click "View Details" button on any product card
2. Modal opens with comprehensive product information
3. View specifications in organized list format
4. Check stock availability
5. Click "Close" or X button to close modal

### Clearing Filters
- Click "Clear All" button in the active filters section
- Resets all filters to default values

## 📊 Sample Product Data

The project includes 12 sample products across 3 categories:

### Electronics (6 products)
- Wireless Headphones Pro - $199.99
- Smart Watch Ultra - $349.99
- Mechanical Keyboard RGB - $129.99
- Portable SSD 1TB - $89.99
- 4K Webcam Pro - $149.99

### Accessories (5 products)
- USB-C Hub Pro - $79.99
- Laptop Stand - $49.99
- Wireless Charger - $34.99
- Blue Light Glasses - $59.99
- Desk Lamp LED - $54.99

### Clothing (2 products)
- Tech T-Shirt - $24.99
- Programming Hoodie - $44.99 (Out of Stock)

Each product includes:
- Unique ID and name
- Category classification
- Original price and discounted price
- Product rating (1-5 stars)
- Review count
- Stock status
- Detailed specifications
- Generated SVG image

## 🎨 Customization Guide

### Adding New Products
Edit `script.js` and add to the `products` array:

```javascript
{
    id: 13,
    name: "Your Product Name",
    category: "electronics", // electronics, accessories, or clothing
    price: 99.99,
    originalPrice: 129.99,
    image: "image-url-or-data-uri",
    description: "Product description",
    rating: 4.5,
    reviews: 100,
    inStock: true,
    specs: {
        "Spec 1": "Value 1",
        "Spec 2": "Value 2"
    }
}
```

### Changing Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #3498db;        /* Main blue */
    --secondary-color: #2c3e50;      /* Dark navy */
    --accent-color: #e74c3c;         /* Red */
    --success-color: #27ae60;        /* Green */
    /* ...other variables */
}
```

### Modifying Layout
- **Sidebar Width**: Change `grid-template-columns` in `.layout`
- **Product Grid Columns**: Adjust `grid-template-columns` in `.products-grid`
- **Container Width**: Modify `max-width` in `.container`

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Flexbox, Grid, Media Queries, Custom Properties
- **JavaScript (ES6+)**: DOM manipulation, event handling, array methods

### Key JavaScript Functions

| Function | Purpose |
|----------|---------|
| `setupEventListeners()` | Initialize all event handlers |
| `applyFilters()` | Filter products based on criteria |
| `sortProducts()` | Sort filtered products |
| `displayProducts()` | Render products to DOM |
| `createProductCard()` | Generate individual product cards |
| `openProductModal()` | Display product details in modal |

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Desktop | 1200px+ | Sidebar + Main |
| Tablet | 768px-1199px | Flexible Grid |
| Mobile | 480px-767px | Single Column |
| Small Mobile | <360px | Optimized Single |

## 🎯 Learning Outcomes

This project teaches:
- ✓ HTML semantic structure
- ✓ CSS Grid and Flexbox layouts
- ✓ Responsive web design
- ✓ JavaScript DOM manipulation
- ✓ Event handling and listeners
- ✓ Array filtering and sorting
- ✓ Modal implementations
- ✓ State management
- ✓ Data-driven UI updates
- ✓ Code organization and best practices

## 🚀 Future Enhancement Ideas

1. **Shopping Cart**
   - Add products to cart
   - Update quantities
   - Calculate totals
   - Local storage persistence

2. **User Authentication**
   - Login/Sign up
   - User profiles
   - Order history

3. **Backend Integration**
   - Connect to API
   - Database for products
   - Dynamic product loading

4. **Advanced Features**
   - Product search
   - Wishlist functionality
   - Product reviews section
   - Related products
   - Product comparison

5. **Performance**
   - Image optimization
   - Lazy loading
   - Code minification
   - Caching strategies

6. **Analytics**
   - Product views tracking
   - Filter usage analytics
   - User behavior metrics

## 📝 Code Examples

### Adding Event Listener
```javascript
document.getElementById('apply-price-filter').addEventListener('click', function() {
    // Get values
    const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
    const maxPrice = parseFloat(document.getElementById('max-price').value) || 2000;
    
    // Update filter
    currentFilters.minPrice = minPrice;
    currentFilters.maxPrice = maxPrice;
    
    // Apply
    applyFilters();
});
```

### Filtering Products
```javascript
filteredProducts = products.filter(product => {
    const categoryMatch = currentFilters.category === 'all' || 
                         product.category === currentFilters.category;
    const priceMatch = product.price >= currentFilters.minPrice && 
                      product.price <= currentFilters.maxPrice;
    const stockMatch = !currentFilters.inStockOnly || product.inStock;
    
    return categoryMatch && priceMatch && stockMatch;
});
```

## 🐛 Troubleshooting

**Products not showing?**
- Check browser console for errors
- Ensure JavaScript is enabled
- Verify HTML file is loaded correctly

**Filters not working?**
- Clear browser cache
- Check filter values are valid
- Verify product data exists

**Modal not opening?**
- Check for JavaScript errors in console
- Ensure product is in stock (disabled if out of stock)
- Verify modal HTML is present

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as an educational eCommerce project for learning web development fundamentals.

## 🙏 Acknowledgments

- Built with vanilla JavaScript (no frameworks)
- Uses modern CSS3 features
- Designed with responsive mobile-first approach
- Inspired by modern eCommerce websites

---

**Happy Coding!** Feel free to customize and extend this project for your learning journey. 🚀
