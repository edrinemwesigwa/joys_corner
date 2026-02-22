# Retail Shop Management System

A comprehensive web-based retail shop management system designed for small to medium-sized retail businesses in Uganda. This system provides all the essential features needed to manage inventory, process sales, and track business performance.

## Features

### 📦 Inventory Management
- **Product Management**: Add, edit, delete products with detailed information
- **Categories**: Organize products into categories (Food, Clothing, Electronics, Household, Other)
- **Stock Tracking**: Real-time stock level monitoring
- **Low Stock Alerts**: Automatic warnings for products below minimum stock levels
- **Search & Filter**: Powerful search and filtering capabilities
- **Restock Management**: Easy restock operations

### 💰 Point of Sale (POS)
- **Sales Processing**: Fast and efficient sales transactions
- **Product Search**: Quick product lookup
- **Cart Management**: Add/remove items, update quantities
- **Price Calculation**: Automatic subtotal, tax, and total calculation
- **Receipt Printing**: Print professional receipts
- **Stock Reduction**: Automatically updates inventory when sales are completed

### 📊 Sales Tracking
- **Sales History**: Complete record of all transactions
- **Date Filtering**: Filter sales by specific date ranges
- **Transaction Details**: View comprehensive sale information including items sold
- **Sales Reporting**: Detailed sales analysis

### 📈 Reports & Analytics
- **Daily/Monthly Sales**: Total sales for today and current month
- **Product Statistics**: Number of products in stock and low stock items
- **Top Selling Products**: Identify best-selling items
- **Real-time Updates**: Live data synchronization across all sections

### ⚙️ Settings
- **Shop Configuration**: Customize shop name and address
- **Tax Configuration**: Set tax rate (default: 18%)
- **Stock Settings**: Configure low stock alert levels
- **Data Management**: Export/Import functionality
- **Reset Options**: Clear all data if needed

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs locally in your browser

### Installation
1. Download or clone this repository
2. Open `index.html` in your web browser
3. The system will automatically create sample data if no existing data is found

### Usage

#### Inventory Management
1. Click "Inventory" in the navigation bar
2. Add new products using the "Add Product" button
3. View and manage existing products in the inventory grid
4. Use search and filter to find specific products
5. Edit or delete products as needed

#### Processing Sales
1. Click "Point of Sale" in the navigation bar
2. Search for products using the search bar
3. Click products to add them to the cart
4. Adjust quantities or remove items from the cart
5. Click "Complete Sale" to finalize the transaction
6. Print the receipt for the customer

#### Viewing Reports
1. Click "Reports" in the navigation bar
2. View real-time sales statistics and product information
3. Check top selling products and low stock alerts
4. Use date filters to view specific time periods

## Data Storage

The system uses browser localStorage for data persistence. This means:
- Data is stored locally on your computer
- No internet connection is required after initial load
- Data remains available even when you close the browser

## Customization

You can customize the system by modifying the following:

### Colors
Edit the CSS variables in `styles.css` to change the color scheme

### Default Settings
Modify the `settings` object in `script.js` to change:
- Shop name and address
- Tax rate
- Low stock alert level

### Default Products
Add or remove products in the initial products array in `script.js`

## Technical Features

- **Responsive Design**: Works on desktop, tablets, and mobile devices
- **Offline Capability**: Full functionality without internet connection
- **Fast Performance**: Optimized for speed and efficiency
- **Modern UI**: Clean and intuitive user interface
- **Security**: Local data storage with no server dependencies

## Browser Compatibility

- Chrome (recommended): Latest version
- Firefox: Latest version
- Safari: Latest version
- Edge: Latest version

## Print Functionality

Receipts are designed to be printed directly from your browser. The system will automatically format the receipt for optimal printing.

## Security Note

Since this system stores data in your browser's localStorage, it's recommended to:
- Use this system on a trusted computer
- Keep your browser and operating system updated
- Consider exporting data regularly as a backup

## License

MIT License - feel free to use and modify for your business needs.

## Support

This is an open-source project. If you need assistance or have feature requests, please consider:
- Checking the code comments for documentation
- Modifying the code to meet your specific requirements
- Searching for similar solutions online

## Future Enhancements

- Barcode scanner integration
- Customer management
- Multiple payment methods
- Cloud synchronization
- Multi-user support
- Advanced reporting

## Contributing

Contributions are welcome! If you find bugs or have ideas for improvements, please:
1. Fork the repository
2. Make your changes
3. Submit a pull request

## Contact

For business inquiries or custom development:
- Email: [your-email@example.com]
- Website: [your-website.com]

---

**Note**: This system is designed for small retail businesses and stores all data locally on your device. For larger businesses with multiple locations or advanced requirements, consider enterprise-level solutions.