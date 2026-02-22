// Retail Shop Management System - JavaScript

// Data Storage
let products = [];
let sales = [];
let settings = {
    shopName: "Joy's Retail Shop",
    shopAddress: "Kampala, Uganda",
    taxRate: 18,
    lowStockLevel: 10
};

// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.content-section');

// Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    loadData();
    setupNavButtons();
    updateClock();
    setInterval(updateClock, 1000);
    renderInventory();
    renderPosProducts();
    renderSales();
    renderReports();
    loadSettings();
}

// Navigation
function setupNavButtons() {
    navButtons.forEach(button => {
        button.addEventListener('click', function () {
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
        });
    });
}

function showSection(sectionId) {
    sections.forEach(section => section.classList.add('hidden'));
    navButtons.forEach(button => button.classList.remove('active'));

    const section = document.getElementById(sectionId);
    section.classList.remove('hidden');

    const activeButton = document.querySelector(`[data-section="${sectionId}"]`);
    activeButton.classList.add('active');

    if (sectionId === 'reports') {
        renderReports();
    } else if (sectionId === 'sales') {
        renderSales();
    } else if (sectionId === 'pos') {
        updatePosDateTime();
        renderPosProducts();
    }
}

// Clock
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    if (document.getElementById('posTime')) {
        document.getElementById('posTime').textContent = timeString;
    }
}

function updatePosDateTime() {
    const now = new Date();
    const dateString = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    document.getElementById('posDate').textContent = dateString;
    document.getElementById('posTime').textContent = timeString;
}

// Data Persistence
function loadData() {
    const storedProducts = localStorage.getItem('retailShopProducts');
    const storedSales = localStorage.getItem('retailShopSales');
    const storedSettings = localStorage.getItem('retailShopSettings');

    if (storedProducts) {
        products = JSON.parse(storedProducts);
    } else {
        // Default products
        products = [
            { id: 1, name: 'Milk', category: 'food', buyingPrice: 500, sellingPrice: 700, stock: 25, barcode: '1234567890' },
            { id: 2, name: 'Bread', category: 'food', buyingPrice: 800, sellingPrice: 1200, stock: 15, barcode: '0987654321' },
            { id: 3, name: 'Eggs (12pcs)', category: 'food', buyingPrice: 1500, sellingPrice: 2200, stock: 8, barcode: '1122334455' },
            { id: 4, name: 'Rice (1kg)', category: 'food', buyingPrice: 3000, sellingPrice: 4500, stock: 12, barcode: '2233445566' },
            { id: 5, name: 'Soap', category: 'household', buyingPrice: 600, sellingPrice: 1000, stock: 30, barcode: '3344556677' },
            { id: 6, name: 'Toothpaste', category: 'household', buyingPrice: 1200, sellingPrice: 1800, stock: 18, barcode: '4455667788' },
            { id: 7, name: 'Smartphone Charger', category: 'electronics', buyingPrice: 5000, sellingPrice: 8000, stock: 5, barcode: '5566778899' }
        ];
    }

    if (storedSales) {
        sales = JSON.parse(storedSales);
    }

    if (storedSettings) {
        settings = JSON.parse(storedSettings);
    }
}

function saveData() {
    localStorage.setItem('retailShopProducts', JSON.stringify(products));
    localStorage.setItem('retailShopSales', JSON.stringify(sales));
    localStorage.setItem('retailShopSettings', JSON.stringify(settings));
}

// Inventory Management
function renderInventory() {
    const grid = document.getElementById('inventoryGrid');
    const filteredProducts = getFilteredProducts();

    grid.innerHTML = filteredProducts.map(product => `
        <div class="inventory-item ${product.stock <= settings.lowStockLevel ? 'stock-low' : ''}">
            <h3>${product.name}</h3>
            <div class="product-info">
                <div class="info-row">
                    <span class="label">Category:</span>
                    <span class="value">${capitalizeFirst(product.category)}</span>
                </div>
                <div class="info-row">
                    <span class="label">Buying Price:</span>
                    <span class="value">${formatCurrency(product.buyingPrice)}</span>
                </div>
                <div class="info-row">
                    <span class="label">Selling Price:</span>
                    <span class="value">${formatCurrency(product.sellingPrice)}</span>
                </div>
                <div class="info-row">
                    <span class="label">Stock:</span>
                    <span class="value stock-value">${product.stock} items</span>
                </div>
                <div class="info-row">
                    <span class="label">Barcode:</span>
                    <span class="value">${product.barcode || 'N/A'}</span>
                </div>
            </div>
            <div class="actions">
                <button class="btn-secondary" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        </div>
    `).join('');

    renderLowStockWarning();
    updateReports();
}

function searchInventory() {
    renderInventory();
}

function filterInventory() {
    renderInventory();
}

function getFilteredProducts() {
    const searchTerm = document.getElementById('inventorySearch').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;

    return products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
}

function renderLowStockWarning() {
    const lowStockProducts = products.filter(product => product.stock <= settings.lowStockLevel);
    const warningDiv = document.getElementById('lowStockWarning');
    const listDiv = document.getElementById('lowStockList');

    if (lowStockProducts.length > 0) {
        warningDiv.style.display = 'block';
        listDiv.innerHTML = lowStockProducts.map(product => `
            <div class="low-stock-item">
                <span><strong>${product.name}</strong> - Stock: ${product.stock} items</span>
                <button class="btn-primary" onclick="restockProduct(${product.id})">Restock</button>
            </div>
        `).join('');
    } else {
        warningDiv.style.display = 'none';
    }
}

// Product Modal
function showAddProductModal() {
    document.getElementById('productModal').classList.add('show');
    clearProductModal();
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
}

function clearProductModal() {
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = 'food';
    document.getElementById('buyingPrice').value = '';
    document.getElementById('sellingPrice').value = '';
    document.getElementById('stockQuantity').value = '';
    document.getElementById('productBarcode').value = '';
}

function addProduct() {
    const product = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        buyingPrice: parseFloat(document.getElementById('buyingPrice').value),
        sellingPrice: parseFloat(document.getElementById('sellingPrice').value),
        stock: parseInt(document.getElementById('stockQuantity').value),
        barcode: document.getElementById('productBarcode').value
    };

    products.push(product);
    saveData();
    renderInventory();
    renderPosProducts();
    closeProductModal();

    showNotification('Product added successfully!', 'success');
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('buyingPrice').value = product.buyingPrice;
    document.getElementById('sellingPrice').value = product.sellingPrice;
    document.getElementById('stockQuantity').value = product.stock;
    document.getElementById('productBarcode').value = product.barcode;

    const modalFooter = document.querySelector('.modal-footer');
    modalFooter.innerHTML = `
        <button class="btn-secondary" onclick="closeProductModal()">Cancel</button>
        <button class="btn-primary" onclick="updateProduct(${productId})">Update Product</button>
    `;

    document.querySelector('.modal-header h3').textContent = 'Edit Product';
    document.getElementById('productModal').classList.add('show');
}

function updateProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    product.name = document.getElementById('productName').value;
    product.category = document.getElementById('productCategory').value;
    product.buyingPrice = parseFloat(document.getElementById('buyingPrice').value);
    product.sellingPrice = parseFloat(document.getElementById('sellingPrice').value);
    product.stock = parseInt(document.getElementById('stockQuantity').value);
    product.barcode = document.getElementById('productBarcode').value;

    saveData();
    renderInventory();
    renderPosProducts();
    closeProductModal();

    // Reset modal
    document.querySelector('.modal-header h3').textContent = 'Add Product';
    const modalFooter = document.querySelector('.modal-footer');
    modalFooter.innerHTML = `
        <button class="btn-secondary" onclick="closeProductModal()">Cancel</button>
        <button class="btn-primary" onclick="addProduct()">Add Product</button>
    `;

    showNotification('Product updated successfully!', 'success');
}

function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }

    products = products.filter(p => p.id !== productId);
    saveData();
    renderInventory();
    renderPosProducts();
    showNotification('Product deleted successfully!', 'success');
}

function restockProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const restockQuantity = prompt(`Enter quantity to restock for ${product.name}:`, '50');
    if (!restockQuantity || isNaN(restockQuantity)) {
        return;
    }

    product.stock += parseInt(restockQuantity);
    saveData();
    renderInventory();
    showNotification('Product restocked successfully!', 'success');
}

// POS System
let currentCart = [];

function renderPosProducts() {
    const grid = document.getElementById('posProductGrid');
    const searchTerm = document.getElementById('posSearch').value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    grid.innerHTML = filteredProducts.map(product => `
        <div class="pos-product-item" onclick="addToCart(${product.id})">
            <h4>${product.name}</h4>
            <div class="price">${formatCurrency(product.sellingPrice)}</div>
            <div style="font-size: 0.8rem; color: #6c757d;">Stock: ${product.stock}</div>
        </div>
    `).join('');
}

function searchPosProducts() {
    renderPosProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) {
        showNotification('Product is out of stock!', 'error');
        return;
    }

    const existingItem = currentCart.find(item => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        currentCart.push({
            productId: productId,
            name: product.name,
            price: product.sellingPrice,
            quantity: 1
        });
    }

    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const subtotal = document.getElementById('cartSubtotal');
    const tax = document.getElementById('cartTax');
    const total = document.getElementById('cartTotal');

    if (currentCart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #6c757d;">Cart is empty</p>';
        subtotal.textContent = '0.00';
        tax.textContent = '0.00';
        total.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = currentCart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)} each</div>
            </div>
            <div class="cart-item-quantity">
                <button class="btn-secondary" onclick="updateQuantity(${item.productId}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="btn-secondary" onclick="updateQuantity(${item.productId}, 1)">+</button>
                <button class="btn-danger" onclick="removeFromCart(${item.productId})">×</button>
            </div>
        </div>
    `).join('');

    const cartSubtotal = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartTax = (cartSubtotal * settings.taxRate) / 100;
    const cartTotal = cartSubtotal + cartTax;

    subtotal.textContent = formatCurrency(cartSubtotal);
    tax.textContent = formatCurrency(cartTax);
    total.textContent = formatCurrency(cartTotal);
}

function updateQuantity(productId, change) {
    const item = currentCart.find(item => item.productId === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        renderCart();
    }
}

function removeFromCart(productId) {
    currentCart = currentCart.filter(item => item.productId !== productId);
    renderCart();
}

function clearCart() {
    if (currentCart.length === 0) return;

    if (confirm('Are you sure you want to clear the entire cart?')) {
        currentCart = [];
        renderCart();
    }
}

function completeSale() {
    if (currentCart.length === 0) {
        showNotification('Cart is empty!', 'error');
        return;
    }

    // Verify stock levels
    for (const item of currentCart) {
        const product = products.find(p => p.id === item.productId);
        if (!product || product.stock < item.quantity) {
            showNotification(`Insufficient stock for ${item.name}`, 'error');
            return;
        }
    }

    // Create sale record
    const sale = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...currentCart],
        subtotal: currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        tax: (currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * settings.taxRate) / 100,
        total: currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * (1 + settings.taxRate / 100)
    };

    // Update stock
    for (const item of currentCart) {
        const product = products.find(p => p.id === item.productId);
        if (product) {
            product.stock -= item.quantity;
        }
    }

    sales.push(sale);
    saveData();

    // Print receipt
    printReceipt(sale);

    // Clear cart
    currentCart = [];
    renderCart();
    renderInventory();
    renderPosProducts();
    renderSales();
    renderReports();

    showNotification('Sale completed successfully!', 'success');
}

function printReceipt(sale) {
    const receiptWindow = window.open('', '_blank');

    const receiptHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Receipt</title>
            <style>
                body {
                    font-family: 'Courier New', monospace;
                    margin: 0;
                    padding: 20px;
                    text-align: center;
                }
                .receipt {
                    max-width: 300px;
                    margin: 0 auto;
                    border: 2px solid #333;
                    padding: 20px;
                    border-radius: 10px;
                }
                .header {
                    margin-bottom: 20px;
                }
                .shop-name {
                    font-weight: bold;
                    font-size: 18px;
                    margin-bottom: 5px;
                }
                .shop-address {
                    font-size: 12px;
                    margin-bottom: 10px;
                }
                .divider {
                    border-top: 1px dashed #333;
                    margin: 10px 0;
                }
                .items {
                    text-align: left;
                    margin: 15px 0;
                }
                .item {
                    display: flex;
                    justify-content: space-between;
                    margin: 5px 0;
                    font-size: 14px;
                }
                .summary {
                    text-align: right;
                    margin-top: 15px;
                }
                .total {
                    font-weight: bold;
                    font-size: 18px;
                    margin-top: 10px;
                }
                .footer {
                    margin-top: 20px;
                    font-size: 12px;
                }
                @media print {
                    body {
                        padding: 0;
                    }
                    .receipt {
                        border: none;
                        padding: 0;
                        margin: 0;
                    }
                }
            </style>
        </head>
        <body>
            <div class="receipt">
                <div class="header">
                    <div class="shop-name">${settings.shopName}</div>
                    <div class="shop-address">${settings.shopAddress}</div>
                    <div style="font-size: 12px;">Date: ${new Date(sale.date).toLocaleString()}</div>
                    <div style="font-size: 12px;">Sale #: ${sale.id}</div>
                </div>
                
                <div class="divider"></div>
                
                <div class="items">
                    ${sale.items.map(item => `
                        <div class="item">
                            <span>${item.quantity} x ${item.name}</span>
                            <span>${formatCurrency(item.price * item.quantity)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="divider"></div>
                
                <div class="summary">
                    <div>Subtotal: ${formatCurrency(sale.subtotal)}</div>
                    <div>Tax (${settings.taxRate}%): ${formatCurrency(sale.tax)}</div>
                    <div class="total">Total: ${formatCurrency(sale.total)}</div>
                </div>
                
                <div class="divider"></div>
                
                <div class="footer">
                    <div>Thank you for your purchase!</div>
                    <div>Please come again</div>
                </div>
            </div>
            
            <script>
                window.print();
                setTimeout(() => window.close(), 500);
            </script>
        </body>
        </html>
    `;

    receiptWindow.document.write(receiptHTML);
    receiptWindow.document.close();
}

// Sales History
function renderSales() {
    const salesList = document.getElementById('salesList');
    const filteredSales = getFilteredSales();

    if (filteredSales.length === 0) {
        salesList.innerHTML = '<p style="text-align: center; color: #6c757d;">No sales recorded yet</p>';
        return;
    }

    salesList.innerHTML = filteredSales.map(sale => `
        <div class="sale-item">
            <div class="sale-header">
                <span class="sale-number">Sale #${sale.id}</span>
                <span class="sale-time">${new Date(sale.date).toLocaleString()}</span>
            </div>
            <div class="sale-items">
                ${sale.items.map(item => `
                    <div class="sale-item-details">
                        <span>${item.quantity} x ${item.name}</span>
                        <span>${formatCurrency(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="sale-total">
                <span>Total:</span>
                <span>${formatCurrency(sale.total)}</span>
            </div>
        </div>
    `).join('');
}

function filterSales() {
    renderSales();
}

function getFilteredSales() {
    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;

    let filteredSales = [...sales];

    if (fromDate) {
        filteredSales = filteredSales.filter(sale => new Date(sale.date) >= new Date(fromDate));
    }

    if (toDate) {
        filteredSales = filteredSales.filter(sale => new Date(sale.date) <= new Date(toDate + 'T23:59:59'));
    }

    return filteredSales.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Reports
function renderReports() {
    updateReports();
}

function updateReports() {
    const totalSalesToday = calculateTotalSalesToday();
    const totalSalesMonth = calculateTotalSalesMonth();
    const productsInStock = products.length;
    const lowStockItems = products.filter(p => p.stock <= settings.lowStockLevel).length;

    document.getElementById('totalSalesToday').textContent = formatCurrency(totalSalesToday);
    document.getElementById('totalSalesMonth').textContent = formatCurrency(totalSalesMonth);
    document.getElementById('productsInStock').textContent = productsInStock;
    document.getElementById('lowStockItems').textContent = lowStockItems;

    renderTopSellingProducts();
}

function calculateTotalSalesToday() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return sales
        .filter(sale => new Date(sale.date) >= today)
        .reduce((sum, sale) => sum + sale.total, 0);
}

function calculateTotalSalesMonth() {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    return sales
        .filter(sale => new Date(sale.date) >= firstDayOfMonth)
        .reduce((sum, sale) => sum + sale.total, 0);
}

function renderTopSellingProducts() {
    const topSelling = document.getElementById('topSellingProducts');
    const productSales = {};

    sales.forEach(sale => {
        sale.items.forEach(item => {
            if (!productSales[item.productId]) {
                productSales[item.productId] = {
                    name: item.name,
                    quantity: 0,
                    total: 0
                };
            }
            productSales[item.productId].quantity += item.quantity;
            productSales[item.productId].total += item.price * item.quantity;
        });
    });

    const sortedProducts = Object.values(productSales)
        .sort((a, b) => b.total - a.total)
        .slice(0, 10);

    if (sortedProducts.length === 0) {
        topSelling.innerHTML = '<p style="text-align: center; color: #6c757d;">No sales data available</p>';
        return;
    }

    topSelling.innerHTML = sortedProducts.map(product => `
        <div class="top-product-item">
            <span class="product-name">${product.name}</span>
            <span class="product-sales">${product.quantity} items - ${formatCurrency(product.total)}</span>
        </div>
    `).join('');
}

// Settings
function loadSettings() {
    document.getElementById('shopName').value = settings.shopName;
    document.getElementById('shopAddress').value = settings.shopAddress;
    document.getElementById('taxRate').value = settings.taxRate;
    document.getElementById('lowStockLevel').value = settings.lowStockLevel;
}

function saveSettings() {
    settings.shopName = document.getElementById('shopName').value;
    settings.shopAddress = document.getElementById('shopAddress').value;
    settings.taxRate = parseFloat(document.getElementById('taxRate').value);
    settings.lowStockLevel = parseInt(document.getElementById('lowStockLevel').value);

    saveData();
    renderInventory();
    renderReports();
    showNotification('Settings saved successfully!', 'success');
}

function resetData() {
    if (!confirm('WARNING: This will erase all data including products and sales history. Are you sure?')) {
        return;
    }

    products = [];
    sales = [];
    saveData();

    renderInventory();
    renderPosProducts();
    renderSales();
    renderReports();

    showNotification('Data reset successfully!', 'success');
}

// Utility Functions
function formatCurrency(amount) {
    return amount.toLocaleString('en-US', {
        style: 'currency',
        currency: 'UGX',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 8px;
        z-index: 2000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.addEventListener('click', function (event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeProductModal();
    }
});

// Export/Import functionality
function exportData() {
    const data = {
        products,
        sales,
        settings
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `retailshop-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function importData(event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        try {
            const importedData = JSON.parse(e.target.result);

            if (confirm('This will replace all existing data. Continue?')) {
                if (importedData.products) products = importedData.products;
                if (importedData.sales) sales = importedData.sales;
                if (importedData.settings) settings = importedData.settings;

                saveData();
                initializeApp();
                showNotification('Data imported successfully!', 'success');
            }
        } catch (error) {
            showNotification('Error importing data: Invalid file format', 'error');
        }
    };

    reader.readAsText(file);
}

// Keyboard shortcuts
document.addEventListener('keydown', function (event) {
    if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
            case 's':
                event.preventDefault();
                saveData();
                showNotification('Data saved successfully!', 'success');
                break;
            case 'p':
                event.preventDefault();
                print();
                break;
        }
    }
});