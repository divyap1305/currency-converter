// Get references to the HTML elements
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');
const swapBtn = document.getElementById('swapBtn');
const rateInfoDiv = document.getElementById('rateInfo');

// Base URL of the currency API (no API key needed)
const API_BASE_URL = 'https://open.er-api.com/v6/latest';

// --- Initial state: disable button until currencies are loaded ---
convertBtn.disabled = true;
convertBtn.textContent = 'Loading...';
resultDiv.textContent = 'Loading currencies...';
rateInfoDiv.textContent = '';

// Helper function to toggle loading state on the button during conversion
function setLoading(isLoading) {
    if (isLoading) {
        convertBtn.disabled = true;
        convertBtn.textContent = 'Converting...';
    } else {
        convertBtn.disabled = false;
        convertBtn.textContent = 'Convert';
    }
}

// Load available currencies and populate the dropdowns
function loadCurrencies() {
    fetch(`${API_BASE_URL}/USD`)
        .then(response => response.json())
        .then(data => {
            if (data.result !== 'success') {
                console.error('Error loading currencies:', data);
                resultDiv.textContent = 'Could not load currency list. Please refresh the page.';
                resultDiv.classList.add('error');
                return;
            }

            let currencyCodes = Object.keys(data.rates);

            // Ensure base is also included
            if (!currencyCodes.includes(data.base)) {
                currencyCodes.push(data.base);
            }

            currencyCodes.sort();

            // Clear existing options
            fromCurrencySelect.innerHTML = '';
            toCurrencySelect.innerHTML = '';

            // Populate dropdowns
            currencyCodes.forEach(code => {
                const optFrom = document.createElement('option');
                optFrom.value = code;
                optFrom.textContent = code;
                fromCurrencySelect.appendChild(optFrom);

                const optTo = document.createElement('option');
                optTo.value = code;
                optTo.textContent = code;
                toCurrencySelect.appendChild(optTo);
            });

            // Set FROM default
            fromCurrencySelect.value = 'USD';

            // 🔹 Try to detect local currency safely
            let localCurrency = null;
            try {
                const opts = new Intl.NumberFormat().resolvedOptions();
                if (opts && typeof opts.currency === 'string') {
                    localCurrency = opts.currency;
                }
            } catch (e) {
                console.warn('Could not detect local currency via Intl:', e);
            }

            // 🔹 Decide TO default: localCurrency → INR → EUR
            if (localCurrency && currencyCodes.includes(localCurrency)) {
                toCurrencySelect.value = localCurrency;
            } else if (currencyCodes.includes('INR')) {
                toCurrencySelect.value = 'INR';
            } else if (currencyCodes.includes('EUR')) {
                toCurrencySelect.value = 'EUR';
            } else {
                // Fallback: just pick the same as FROM to avoid empty
                toCurrencySelect.value = fromCurrencySelect.value;
            }

            // Clear loading messages
            resultDiv.textContent = '';
            rateInfoDiv.textContent = '';
            resultDiv.classList.remove('error');
            convertBtn.disabled = false;
            convertBtn.textContent = 'Convert';
        })
        .catch(error => {
            console.error('Network error while loading currencies:', error);
            resultDiv.textContent = 'Failed to load currencies. Check your internet and refresh.';
            resultDiv.classList.add('error');
            rateInfoDiv.textContent = '';
            convertBtn.disabled = true;
            convertBtn.textContent = 'Unavailable';
        });
}

// Call once on load
loadCurrencies();

// --- Swap button logic ---
if (swapBtn) {
    swapBtn.addEventListener('click', () => {
        const temp = fromCurrencySelect.value;
        fromCurrencySelect.value = toCurrencySelect.value;
        toCurrencySelect.value = temp;

        // Clear any previous result & rate info after swap
        resultDiv.textContent = '';
        resultDiv.classList.remove('error');
        rateInfoDiv.textContent = '';
    });
} else {
    console.warn('swapBtn not found in DOM');
}

// --- Convert button logic ---
convertBtn.addEventListener('click', () => {
    resultDiv.classList.remove('error');
    rateInfoDiv.textContent = '';

    const amountText = amountInput.value.trim();
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    // Validation: amount
    if (amountText === '') {
        resultDiv.textContent = 'Please enter an amount.';
        resultDiv.classList.add('error');
        return;
    }

    const amount = Number(amountText);
    if (isNaN(amount) || amount <= 0) {
        resultDiv.textContent = 'Please enter a valid amount greater than 0.';
        resultDiv.classList.add('error');
        return;
    }

    // Same currency case
    if (fromCurrency === toCurrency) {
        resultDiv.textContent = `${amount.toFixed(2)} ${fromCurrency} = ${amount.toFixed(2)} ${toCurrency}`;
        rateInfoDiv.textContent = `1 ${fromCurrency} = 1.0000 ${toCurrency}`;
        return;
    }

    resultDiv.textContent = 'Converting...';
    setLoading(true);

    fetch(`${API_BASE_URL}/${fromCurrency}`)
        .then(response => response.json())
        .then(data => {
            if (data.result !== 'success') {
                console.error('API error:', data);
                resultDiv.textContent = 'Could not fetch rates. Please try again.';
                resultDiv.classList.add('error');
                rateInfoDiv.textContent = '';
                return;
            }

            const rate = data.rates[toCurrency];

            if (typeof rate !== 'number') {
                resultDiv.textContent = 'Could not get conversion rate for selected currencies.';
                resultDiv.classList.add('error');
                rateInfoDiv.textContent = '';
                return;
            }

            const convertedAmount = rate * amount;
            resultDiv.textContent = `${amount.toFixed(2)} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
            rateInfoDiv.textContent = `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`;
        })
        .catch(error => {
            console.error('Error while fetching conversion:', error);
            resultDiv.textContent = 'Something went wrong. Please check your internet and try again.';
            resultDiv.classList.add('error');
            rateInfoDiv.textContent = '';
        })
        .finally(() => {
            setLoading(false);
        });
});
