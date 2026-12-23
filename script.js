document.addEventListener("DOMContentLoaded", () => {
    
    // Smooth Loader Execution
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }, 2200); 
    }

    // Dark Mode Architecture State Management
    const darkToggle = document.getElementById('dark-mode-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if(darkToggle) darkToggle.innerText = '☀️';
    }

    if (darkToggle) {
        darkToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            let theme = 'light';
            if (document.body.classList.contains('dark-mode')) {
                theme = 'dark';
                darkToggle.innerText = '☀️';
            } else {
                darkToggle.innerText = '🌙';
            }
            localStorage.setItem('theme', theme);
        });
    }

    // Client-Side Filtration Algorithm
    const categoryPills = document.querySelectorAll('#category-filters .filter-pill');
    const brandPills = document.querySelectorAll('#brand-filters .filter-pill');
    const productCards = document.querySelectorAll('#catalog-grid .product-card');

    let activeCategory = 'all';
    let activeBrand = 'all';

    function filterProducts() {
        productCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            const cardBrand = card.getAttribute('data-brand');

            const catMatch = (activeCategory === 'all' || cardCat === activeCategory);
            const brandMatch = (activeBrand === 'all' || cardBrand === activeBrand);

            if (catMatch && brandMatch) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    categoryPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            document.querySelector('#category-filters .active').classList.remove('active');
            e.target.classList.add('active');
            activeCategory = e.target.getAttribute('data-filter');
            filterProducts();
        });
    });

    brandPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            document.querySelector('#brand-filters .active').classList.remove('active');
            e.target.classList.add('active');
            activeBrand = e.target.getAttribute('data-filter');
            filterProducts();
        });
    });

    // Datasheet Mock Action
    document.querySelectorAll('.dwn-data').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Technical Datasheet PDF download initialized.');
        });
    });

    // Request Cart Workflow
    let requestCart = {};
    const quoteCountLabel = document.getElementById('quote-count');
    const quoteModal = document.getElementById('quote-modal');
    const openQuoteBtn = document.getElementById('open-quote-btn');
    const closeQuoteBtn = document.getElementById('close-modal');
    const quoteItemsDiv = document.getElementById('quote-items');
    const rfqForm = document.getElementById('rfq-form');

    document.querySelectorAll('.add-to-req').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const name = e.target.getAttribute('data-name');
            const brand = e.target.getAttribute('data-brand');
            
            if(requestCart[id]) {
                requestCart[id].qty += 1;
            } else {
                requestCart[id] = { name: name, brand: brand, qty: 1 };
            }
            
            updateCartCount();
            
            const originalText = e.target.innerText;
            e.target.innerText = "✓ Added";
            e.target.style.backgroundColor = "#25D366"; 
            e.target.style.color = "white";
            e.target.style.borderColor = "#25D366";
            
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "var(--navy-dark)";
                e.target.style.borderColor = "var(--navy-dark)";
            }, 1800);
        });
    });

    function updateCartCount() {
        const totalItems = Object.values(requestCart).reduce((sum, item) => sum + item.qty, 0);
        if(quoteCountLabel) quoteCountLabel.innerText = totalItems;
    }

    if(openQuoteBtn) {
        openQuoteBtn.addEventListener('click', () => {
            renderCartItems();
            quoteModal.style.display = 'flex';
        });
    }
    
    if(closeQuoteBtn) {
        closeQuoteBtn.addEventListener('click', () => {
            quoteModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if(e.target === quoteModal) quoteModal.style.display = 'none';
    });

    function renderCartItems() {
        if(!quoteItemsDiv) return;
        
        if(Object.keys(requestCart).length === 0) {
            quoteItemsDiv.innerHTML = '<p style="margin-bottom:20px; color:var(--text-light)">Your request list is currently empty.</p>';
            return;
        }

        let html = '<ul style="list-style:none; margin-bottom: 24px; padding: 15px; background: var(--industrial-gray); border-radius: 6px;">';
        for(let id in requestCart) {
            const item = requestCart[id];
            html += `
                <li style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #ddd; padding-bottom:10px; font-weight:600; font-size:0.95rem;">
                    <span style="color:var(--navy-dark);">${item.name} <span style="font-size:0.8rem; color:var(--text-light);">(${item.brand})</span></span>
                    <span style="color:var(--accent-red);">Qty: ${item.qty}</span>
                </li>
            `;
        }
        html += '</ul>';
        quoteItemsDiv.innerHTML = html;
    }

    if(rfqForm) {
        rfqForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if(Object.keys(requestCart).length === 0) {
                alert('Please add products to your request before submitting.');
                return;
            }

            const name = document.getElementById('cust-name').value;
            const company = document.getElementById('cust-company').value;
            const phone = document.getElementById('cust-phone').value;
            const notes = document.getElementById('cust-notes').value;

            let message = `*New Request for Quotation (RFQ)*\n\n`;
            message += `*Customer Details:*\n`;
            message += `- Name: ${name}\n`;
            message += `- Company: ${company}\n`;
            message += `- Phone: ${phone}\n\n`;
            
            message += `*Requested Equipment:*\n`;
            for(let id in requestCart) {
                const item = requestCart[id];
                message += `- ${item.qty}x ${item.name} (${item.brand})\n`;
            }
            
            if(notes) {
                message += `\n*Technical Notes:*\n${notes}`;
            }

            const encodedMessage = encodeURIComponent(message);
            const waNumber = "201200120194"; 
            const waURL = `https://wa.me/${waNumber}?text=${encodedMessage}`;
            
            window.open(waURL, '_blank');
            
            requestCart = {};
            updateCartCount();
            rfqForm.reset();
            quoteModal.style.display = 'none';
        });
    }
});