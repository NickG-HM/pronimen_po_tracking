// Supabase configuration
const SUPABASE_URL = 'https://cyrbqtzjegdygmepsymq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN5cmJxdHpqZWdkeWdtZXBzeW1xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyMTMzMDYsImV4cCI6MjA2OTc4OTMwNn0.OO6Vv7_qNBe-17WtbIeGEE9bAeYaQaCqO7rtEaSOc20';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// DOM elements
const searchInput = document.getElementById('po-input');
const searchButton = document.getElementById('search-btn');
const loadingSection = document.getElementById('loading-section');
const resultsSection = document.getElementById('results-section');
const noResultsSection = document.getElementById('no-results-section');
const orderCard = document.getElementById('order-card');
const searchedPoSpan = document.getElementById('searched-po');
const tryAgainButton = document.getElementById('try-again-btn');

// Event listeners
searchButton.addEventListener('click', handleSearch);
tryAgainButton.addEventListener('click', resetSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Format date function
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Get status badge class
function getStatusBadgeClass(status) {
    const statusLower = status.toLowerCase();
    
    if (statusLower.includes('complete') || statusLower.includes('paid') || statusLower.includes('delivered')) {
        return 'status-completed';
    } else if (statusLower.includes('production') || statusLower.includes('control') || statusLower.includes('way')) {
        return 'status-in-progress';
    } else if (statusLower.includes('water') || statusLower.includes('air') || statusLower.includes('customs') || statusLower.includes('delivery')) {
        return 'status-shipped';
    } else {
        return 'status-pending';
    }
}

// Format quantity with units
function formatQuantity(quantity, item) {
    if (!quantity || !item) return 'N/A';
    
    const itemLower = item.toLowerCase();
    if (itemLower.includes('cable')) {
        return `${quantity.toLocaleString()} meters`;
    } else if (itemLower.includes('switch') || itemLower.includes('router') || itemLower.includes('access point')) {
        return `${quantity.toLocaleString()} units`;
    } else if (itemLower.includes('connector') || itemLower.includes('patch')) {
        return `${quantity.toLocaleString()} pieces`;
    } else {
        return `${quantity.toLocaleString()} units`;
    }
}

// Hide all sections
function hideAllSections() {
    loadingSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    noResultsSection.classList.add('hidden');
}

// Show loading state
function showLoading() {
    hideAllSections();
    loadingSection.classList.remove('hidden');
}

// Show results
function showResults(orderData) {
    hideAllSections();
    
    // Create order details HTML
    const orderHTML = `
        <div class="order-header">
            <div>
                <h2 class="order-title">${orderData.po_number}</h2>
                <p class="order-subtitle">${orderData.item || 'Purchase Order'}</p>
            </div>
            <div class="status-badge ${getStatusBadgeClass(orderData.current_stage)}">
                ${orderData.current_stage || 'Unknown Status'}
            </div>
        </div>
        
        <div class="order-details">
            <div class="detail-group">
                <div class="detail-item">
                    <span class="detail-label">Item Description</span>
                    <span class="detail-value large">${orderData.item || 'N/A'}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">Quantity</span>
                    <span class="detail-value accent">${formatQuantity(orderData.qty, orderData.item)}</span>
                </div>
            </div>
            
            <div class="detail-group">
                <div class="detail-item">
                    <span class="detail-label">Factory</span>
                    <span class="detail-value">${orderData.factory || 'N/A'}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">Shipping Mode</span>
                    <span class="detail-value">${orderData.shipping_mode || 'N/A'}</span>
                </div>
            </div>
            
            <div class="detail-group">
                <div class="detail-item">
                    <span class="detail-label">Order Created</span>
                    <span class="detail-value">${formatDate(orderData.created_at)}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">Last Updated</span>
                    <span class="detail-value">${formatDate(orderData.updated_at)}</span>
                </div>
            </div>
        </div>
    `;
    
    orderCard.innerHTML = orderHTML;
    resultsSection.classList.remove('hidden');
}

// Show no results
function showNoResults(searchTerm) {
    hideAllSections();
    searchedPoSpan.textContent = searchTerm;
    noResultsSection.classList.remove('hidden');
}

// Reset search
function resetSearch() {
    hideAllSections();
    searchInput.value = '';
    searchInput.focus();
}

// Handle search
async function handleSearch() {
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        searchInput.focus();
        return;
    }
    
    // Disable search button and show loading
    searchButton.disabled = true;
    searchButton.textContent = 'Searching...';
    showLoading();
    
    try {
        // Search for the PO in Supabase
        const { data, error } = await supabase
            .from('purchase_orders')
            .select('*')
            .eq('po_number', searchTerm.toUpperCase())
            .single();
        
        if (error) {
            if (error.code === 'PGRST116') {
                // No rows returned
                showNoResults(searchTerm);
            } else {
                throw error;
            }
        } else {
            // Order found
            showResults(data);
        }
        
    } catch (error) {
        console.error('Error searching for order:', error);
        
        // Show error as no results
        showNoResults(searchTerm);
    } finally {
        // Re-enable search button
        searchButton.disabled = false;
        searchButton.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM19 19l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Track Order
        `;
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Focus on search input
    searchInput.focus();
    
    // Auto-uppercase input
    searchInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
    });
    
    console.log('Pronimen PO Tracker initialized');
}); 