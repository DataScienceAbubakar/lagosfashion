/**
 * DBSLagosFashion - Checkout & Jumia-Style Multi-Channel Payment Engine
 * Handles Delivery calculations, Card (Verve/Visa/MC), USSD, Bank Transfer & Pay on Delivery
 */

let selectedPaymentMethod = 'card';
let selectedZone = LAGOS_DELIVERY_ZONES[0];
let countdownInterval = null;

document.addEventListener('DOMContentLoaded', () => {
    initCheckoutPage();
});

function initCheckoutPage() {
    renderCheckoutSummary();
    initPaymentTabs();
    initDeliveryZoneListener();
    initCardInputMasking();
    startVirtualAccountTimer();
}

/* ==========================================================================
   Order Summary & Calculations
   ========================================================================== */

function renderCheckoutSummary() {
    const itemsContainer = document.getElementById('checkoutItemsList');
    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div style="text-align: center; padding: 24px 0;">
                <p style="color: var(--text-muted); margin-bottom: 14px;">Your shopping bag is empty.</p>
                <a href="catalog.html" class="btn btn-primary btn-sm">Explore Collection</a>
            </div>
        `;
        return;
    }

    let itemsHtml = '';
    cart.forEach(item => {
        itemsHtml += `
            <div style="display: flex; gap: 12px; margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--border);">
                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 60px; object-fit: cover; border-radius: 4px;">
                <div style="flex-grow: 1;">
                    <div style="font-weight: 700; font-size: 0.88rem;">${item.name}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">Size: ${item.size} | Color: ${item.color} | Qty: ${item.qty}</div>
                </div>
                <div style="font-weight: 700; font-size: 0.9rem;">${formatNaira(item.price * item.qty)}</div>
            </div>
        `;
    });
    itemsContainer.innerHTML = itemsHtml;

    updateFinancialTotals();
}

function updateFinancialTotals() {
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    const deliveryFee = selectedZone ? selectedZone.fee : 2500;
    const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

    if (document.getElementById('checkoutSubtotal')) {
        document.getElementById('checkoutSubtotal').textContent = formatNaira(subtotal);
    }
    if (document.getElementById('checkoutDiscountRow')) {
        const discountRow = document.getElementById('checkoutDiscountRow');
        if (discount > 0) {
            discountRow.style.display = 'flex';
            document.getElementById('checkoutDiscount').textContent = '-' + formatNaira(discount);
        } else {
            discountRow.style.display = 'none';
        }
    }
    if (document.getElementById('checkoutDeliveryFee')) {
        document.getElementById('checkoutDeliveryFee').textContent = formatNaira(deliveryFee);
    }
    if (document.getElementById('checkoutFinalTotal')) {
        document.getElementById('checkoutFinalTotal').textContent = formatNaira(finalTotal);
    }

    // Update amounts in payment panels
    const transferAmountEl = document.getElementById('transferExactAmount');
    if (transferAmountEl) transferAmountEl.textContent = formatNaira(finalTotal);

    updateUssdDisplay(finalTotal);
}

/* ==========================================================================
   Delivery Zone Selection
   ========================================================================== */

function initDeliveryZoneListener() {
    const zoneSelect = document.getElementById('deliveryZoneSelect');
    if (!zoneSelect) return;

    zoneSelect.addEventListener('change', (e) => {
        const zoneId = e.target.value;
        selectedZone = LAGOS_DELIVERY_ZONES.find(z => z.id === zoneId) || LAGOS_DELIVERY_ZONES[0];
        
        // Show delivery time hint
        const timeHint = document.getElementById('deliveryTimeHint');
        if (timeHint) {
            timeHint.textContent = `Estimated Dispatch: ${selectedZone.time}`;
        }

        // Pay on delivery availability check
        const podTab = document.querySelector('[data-method="pod"]');
        const podNotice = document.getElementById('podEligibilityNotice');
        if (selectedZone.id === 'interstate_delivery' || selectedZone.id === 'lagos_outskirts') {
            if (podNotice) {
                podNotice.innerHTML = `⚠️ Pay on Delivery is only available in <strong>Lagos Island & Central Mainland</strong>. Please choose Card, Bank Transfer, or USSD for your selected delivery zone.`;
                podNotice.style.color = '#b91c1c';
            }
        } else {
            if (podNotice) {
                podNotice.innerHTML = `✅ Pay on Delivery is available for your address. Pay with Cash or POS to our dispatch rider upon receipt.`;
                podNotice.style.color = '#15803d';
            }
        }

        updateFinancialTotals();
    });
}

/* ==========================================================================
   Jumia-Style Payment Tabs Switcher
   ========================================================================== */

function initPaymentTabs() {
    const tabButtons = document.querySelectorAll('.payment-tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            selectedPaymentMethod = btn.getAttribute('data-method');

            // Switch active panel
            document.querySelectorAll('.payment-panel').forEach(p => p.classList.remove('active'));
            const targetPanel = document.getElementById(`panel_${selectedPaymentMethod}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   Card Masking & Card Type Detection (Verve, Visa, Mastercard)
   ========================================================================== */

function initCardInputMasking() {
    const cardInput = document.getElementById('cardNumberInput');
    const expiryInput = document.getElementById('cardExpiryInput');
    const cvvInput = document.getElementById('cardCvvInput');
    const cardTypeBadge = document.getElementById('cardTypeBadge');

    if (cardInput) {
        cardInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
            e.target.value = formatted.substring(0, 19);

            // Detect card brand
            if (cardTypeBadge) {
                if (val.startsWith('506') || val.startsWith('6500') || val.startsWith('5078')) {
                    cardTypeBadge.textContent = '🇳🇬 Verve Card';
                    cardTypeBadge.style.color = '#15803d';
                } else if (val.startsWith('4')) {
                    cardTypeBadge.textContent = '💳 Visa';
                    cardTypeBadge.style.color = '#0284c7';
                } else if (val.startsWith('51') || val.startsWith('52') || val.startsWith('53') || val.startsWith('54') || val.startsWith('55')) {
                    cardTypeBadge.textContent = '💳 Mastercard';
                    cardTypeBadge.style.color = '#d97706';
                } else {
                    cardTypeBadge.textContent = 'Local/Intl Card';
                    cardTypeBadge.style.color = 'var(--text-muted)';
                }
            }
        });
    }

    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.length >= 2) {
                e.target.value = val.substring(0, 2) + '/' + val.substring(2, 4);
            } else {
                e.target.value = val;
            }
        });
    }

    if (cvvInput) {
        cvvInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
        });
    }
}

/* ==========================================================================
   USSD Code Generator
   ========================================================================== */

const BANK_USSD_PREFIXES = {
    'gtb': { name: 'GTBank', code: '*737*2*', suffix: '#' },
    'zenith': { name: 'Zenith Bank', code: '*966*00*', suffix: '#' },
    'access': { name: 'Access Bank', code: '*901*3*', suffix: '#' },
    'firstbank': { name: 'First Bank', code: '*894*00*', suffix: '#' },
    'uba': { name: 'UBA', code: '*919*4*', suffix: '#' }
};

function updateUssdDisplay(amount) {
    const bankSelect = document.getElementById('ussdBankSelect');
    const ussdDisplay = document.getElementById('ussdCodeDisplay');
    if (!bankSelect || !ussdDisplay) return;

    const bankKey = bankSelect.value;
    const bankData = BANK_USSD_PREFIXES[bankKey] || BANK_USSD_PREFIXES['gtb'];
    const accountNumber = '0124893120';
    const total = amount || Math.max(0, getCartSubtotal() - getCartDiscount() + (selectedZone ? selectedZone.fee : 2500));

    const generatedCode = `${bankData.code}${total}*${accountNumber}${bankData.suffix}`;
    ussdDisplay.textContent = generatedCode;
}

function copyUssdCode() {
    const ussdText = document.getElementById('ussdCodeDisplay')?.textContent;
    if (ussdText) {
        navigator.clipboard.writeText(ussdText);
        showToast('USSD code copied! Dial on your phone.');
    }
}

/* ==========================================================================
   Virtual Account Timer (Bank Transfer Simulator)
   ========================================================================== */

function startVirtualAccountTimer() {
    let timeLeft = 15 * 60; // 15 minutes
    const timerEl = document.getElementById('transferTimer');
    if (!timerEl) return;

    if (countdownInterval) clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            timerEl.textContent = "Expired. Please refresh.";
            return;
        }

        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function copyAccountNumber() {
    const accNum = document.getElementById('virtualAccountNumber')?.textContent;
    if (accNum) {
        navigator.clipboard.writeText(accNum.trim());
        showToast('Virtual Account number copied!');
    }
}

/* ==========================================================================
   Process Order Submission
   ========================================================================== */

function processCheckoutOrder(e) {
    if (e) e.preventDefault();

    if (cart.length === 0) {
        showToast("Your shopping bag is empty!", "error");
        return;
    }

    // Basic Validation
    const name = document.getElementById('customerName')?.value.trim();
    const phone = document.getElementById('customerPhone')?.value.trim();
    const email = document.getElementById('customerEmail')?.value.trim();
    const address = document.getElementById('customerAddress')?.value.trim();

    if (!name || !phone || !email || !address) {
        showToast("Please fill in all delivery details", "error");
        return;
    }

    // Check POD restrictions
    if (selectedPaymentMethod === 'pod' && (selectedZone.id === 'interstate_delivery' || selectedZone.id === 'lagos_outskirts')) {
        showToast("Pay on delivery is not eligible for your zone. Choose Transfer or Card.", "error");
        return;
    }

    // Create Order Record
    const orderId = 'DBS-' + Math.floor(100000 + Math.random() * 900000);
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    const deliveryFee = selectedZone ? selectedZone.fee : 2500;
    const finalAmount = Math.max(0, subtotal - discount + deliveryFee);

    const orderData = {
        orderId: orderId,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        customer: {
            name: name,
            phone: phone,
            email: email,
            address: address,
            zone: selectedZone.name
        },
        items: [...cart],
        subtotal: subtotal,
        discount: discount,
        deliveryFee: deliveryFee,
        total: finalAmount,
        paymentMethod: getPaymentMethodName(selectedPaymentMethod),
        paymentStatus: selectedPaymentMethod === 'pod' ? 'Pending on Delivery' : 'Paid & Confirmed',
        dispatchEstimate: selectedZone.time
    };

    // If card payment, simulate 3D Secure / OTP prompt modal
    if (selectedPaymentMethod === 'card') {
        showOtpSimulationModal(orderData);
        return;
    }

    // For other methods, execute directly with realistic loading
    executeOrderCompletion(orderData);
}

function getPaymentMethodName(code) {
    switch (code) {
        case 'card': return 'Debit/Credit Card (Paystack Secured)';
        case 'transfer': return 'Instant Bank Transfer (Titan/Wema Bank)';
        case 'ussd': return 'USSD Dial Payment';
        case 'pod': return 'Pay on Delivery (Cash or POS)';
        default: return 'Online Payment';
    }
}

function showOtpSimulationModal(orderData) {
    const modal = document.getElementById('otpModal');
    if (!modal) {
        executeOrderCompletion(orderData);
        return;
    }

    document.getElementById('otpCardEnding').textContent = document.getElementById('cardNumberInput')?.value.slice(-4) || '1234';
    document.getElementById('otpPhoneEnding').textContent = orderData.customer.phone.slice(-4) || '9876';
    modal.style.display = 'flex';

    // Store orderData in window for modal confirmation
    window._pendingOrderData = orderData;
}

function confirmOtpAndComplete() {
    const otpInput = document.getElementById('otpInput')?.value;
    if (!otpInput || otpInput.length < 4) {
        showToast('Please enter the 4-digit OTP sent to your phone (Demo: 1234)', 'error');
        return;
    }

    const modal = document.getElementById('otpModal');
    if (modal) modal.style.display = 'none';

    if (window._pendingOrderData) {
        executeOrderCompletion(window._pendingOrderData);
    }
}

function executeOrderCompletion(orderData) {
    showToast("Processing payment with Nigerian banking switch...", "info");

    const submitBtn = document.getElementById('completeOrderBtn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>⏳ Verifying Transaction...</span>`;
    }

    setTimeout(() => {
        // Save order and clear cart
        localStorage.setItem('dbs_last_order', JSON.stringify(orderData));
        clearCart();

        // Redirect to order confirmation page
        window.location.href = 'order-confirmation.html';
    }, 1800);
}
