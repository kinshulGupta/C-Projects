document.addEventListener('DOMContentLoaded', () => {
    // Pricing Constants (as per C++ program)
    const RATE_PER_MIN_STD = 0.30;
    const RATE_PER_MIN_ISD = 2.30;
    const RATE_PER_CALL = 5.00;
    const MONTHLY_FEE = 250.00;

    // State
    let currentCustomer = null;
    let currentBillReceipt = null;

    // DOM Elements
    const saveCustomerBtn = document.getElementById('saveCustomerBtn');
    const calcSection = document.getElementById('calcSection');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const receiptSection = document.getElementById('receiptSection');
    const receiptContent = document.getElementById('receiptContent');
    const saveBillBtn = document.getElementById('saveBillBtn');
    const historyContent = document.getElementById('historyContent');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    // Load history on mount
    renderHistory();

    // 1. Customer Details Event
    saveCustomerBtn.addEventListener('click', () => {
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();

        if (name && phone && email) {
            currentCustomer = { name, phone, email };
            
            // Enable calculator section
            calcSection.classList.remove('disabled');
            
            // Visual feedback
            saveCustomerBtn.textContent = 'Details Saved ✓';
            saveCustomerBtn.style.backgroundColor = '#10b981'; // Success green
            saveCustomerBtn.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)';
            
            setTimeout(() => {
                saveCustomerBtn.textContent = 'Update Details';
                saveCustomerBtn.style.backgroundColor = '';
                saveCustomerBtn.style.boxShadow = '';
            }, 2500);
            
            // Auto scroll to calc section
            calcSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            alert('Please fill in all customer details (Name, Phone, Email).');
        }
    });

    // 2. Tabs Switcher Logic
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Give current active state
            btn.classList.add('active');
            const target = btn.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
        });
    });

    // 3. Calculation Logic
    function calculate(type, inputValue, rate) {
        if (!currentCustomer) {
            alert("Please save customer details first.");
            return;
        }

        const value = parseInt(inputValue);
        if (isNaN(value) || value < 0) {
            alert("Please enter a valid positive number.");
            return;
        }

        const callCost = value * rate;
        const total = MONTHLY_FEE + callCost;
        
        let displayType = "";
        if (type === "calls") displayType = "Number of Calls";
        else if (type === "std") displayType = "Duration of single call STD";
        else if (type === "isd") displayType = "Duration of single call ISD";

        generateReceipt(displayType, value, total);
    }

    document.getElementById('calcCallsBtn').addEventListener('click', () => {
        calculate("calls", document.getElementById('numberOfCalls').value, RATE_PER_CALL);
    });

    document.getElementById('calcSTDBtn').addEventListener('click', () => {
        calculate("std", document.getElementById('durationSTD').value, RATE_PER_MIN_STD);
    });

    document.getElementById('calcISDBtn').addEventListener('click', () => {
        calculate("isd", document.getElementById('durationISD').value, RATE_PER_MIN_ISD);
    });

    // 4. Generate & Display Receipt
    function generateReceipt(type, value, totalCost) {
        currentBillReceipt = {
            id: Date.now().toString(),
            customer: { ...currentCustomer },
            type: type,
            value: value,
            totalCost: totalCost.toFixed(2),
            timestamp: new Date().toLocaleString()
        };

        receiptContent.innerHTML = `
            <div><span class="label">Customer Name:</span> <span class="value highlight">${currentCustomer.name}</span></div>
            <div><span class="label">Phone:</span> <span class="value">${currentCustomer.phone}</span></div>
            <div><span class="label">Email:</span> <span class="value">${currentCustomer.email}</span></div>
            <div style="margin: 15px 0; border-top: 1px dashed rgba(255,255,255,0.15);"></div>
            <div><span class="label">Monthly Charge:</span> <span class="value">₹${MONTHLY_FEE.toFixed(2)}</span></div>
            <div><span class="label">Basis:</span> <span class="value">${type} (${value})</span></div>
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px dashed rgba(255,255,255,0.15);">
                <span class="label">Total Bill:</span> 
                <span class="value" style="color: #ec4899; font-size: 1.35em; font-weight: 700;">₹${totalCost.toFixed(2)}</span>
            </div>
        `;
        
        receiptSection.classList.remove('hidden');
        receiptSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // 5. Save Record inside browser's LocalStorage (simulating file I/O)
    saveBillBtn.addEventListener('click', () => {
        if (!currentBillReceipt) return;

        // Retrieve existing history or initialize empty array
        let history = JSON.parse(localStorage.getItem('billingDataHistory')) || [];
        history.push(currentBillReceipt);
        
        // Save back to LocalStorage
        localStorage.setItem('billingDataHistory', JSON.stringify(history));

        // Visual feedback
        const btnOriginalText = saveBillBtn.textContent;
        saveBillBtn.textContent = "Saved to History ✓";
        saveBillBtn.style.backgroundColor = "#10b981";
        saveBillBtn.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.4)";
        
        setTimeout(() => {
            saveBillBtn.textContent = "Save to History";
            saveBillBtn.style.backgroundColor = "";
            saveBillBtn.style.boxShadow = "";
            receiptSection.classList.add('hidden');
            
            // Clear inputs
            document.getElementById('numberOfCalls').value = '';
            document.getElementById('durationSTD').value = '';
            document.getElementById('durationISD').value = '';
        }, 2000);

        renderHistory();
    });

    // 6. View/Read History
    function renderHistory() {
        let history = JSON.parse(localStorage.getItem('billingDataHistory')) || [];
        
        if (history.length === 0) {
            historyContent.innerHTML = '<p class="empty-state">No past bills found.</p>';
            return;
        }

        // Render backwards (newest first)
        historyContent.innerHTML = history.reverse().map(record => `
            <div class="history-item">
                <div style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 8px;">${record.timestamp}</div>
                <div style="font-size: 1.1rem; color: #f8fafc; margin-bottom: 4px;"><strong>${record.customer.name}</strong></div>
                <div style="font-size: 0.9rem; margin-bottom: 8px;">📞 ${record.customer.phone} | ✉️ ${record.customer.email}</div>
                <div style="color: #cbd5e1; font-size: 0.95em; margin-bottom: 8px;">${record.type}: <strong style="color: white;">${record.value}</strong></div>
                <div style="color: #ec4899; font-weight: 600; font-size: 1.1em; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 8px;">Total: ₹${record.totalCost}</div>
            </div>
        `).join('');
    }

    // 7. Clear History Function
    clearHistoryBtn.addEventListener('click', () => {
        let history = JSON.parse(localStorage.getItem('billingDataHistory')) || [];
        if (history.length === 0) return;

        if(confirm("Are you sure you want to clear all billing history forever?")) {
            localStorage.removeItem('billingDataHistory');
            renderHistory();
        }
    });

    // 8. Download specific person history
    const downloadHistoryBtn = document.getElementById('downloadHistoryBtn');
    const downloadSearchInput = document.getElementById('downloadSearchInput');
    
    if (downloadHistoryBtn && downloadSearchInput) {
        downloadHistoryBtn.addEventListener('click', () => {
            const searchTerm = downloadSearchInput.value.trim().toLowerCase();
            if (!searchTerm) {
                alert('Please enter a name or phone number to download history.');
                return;
            }

            let history = JSON.parse(localStorage.getItem('billingDataHistory')) || [];
            if (history.length === 0) {
                alert('No billing history found.');
                return;
            }

            const personHistory = history.filter(record => 
                (record.customer.name && record.customer.name.toLowerCase().includes(searchTerm)) || 
                (record.customer.phone && record.customer.phone.includes(searchTerm))
            );

            if (personHistory.length === 0) {
                alert('No billing history found for this person.');
                return;
            }

            let textContent = `Billing History for: ${searchTerm}\n`;
            textContent += `Generated on: ${new Date().toLocaleString()}\n`;
            textContent += `--------------------------------------------------\n\n`;

            personHistory.forEach((record, index) => {
                textContent += `Record #${index + 1}\n`;
                textContent += `Date: ${record.timestamp}\n`;
                textContent += `Name: ${record.customer.name}\n`;
                textContent += `Phone: ${record.customer.phone}\n`;
                textContent += `Email: ${record.customer.email}\n`;
                textContent += `Basis: ${record.type} (${record.value})\n`;
                textContent += `Total Bill: Rs. ${record.totalCost}\n`;
                textContent += `--------------------------------------------------\n`;
            });

            const blob = new Blob([textContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${searchTerm.replace(/\s+/g, '_')}_billing_history.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

});
