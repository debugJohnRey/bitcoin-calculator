const USD_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const BTC_API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd';

const priceElement = document.getElementById('current-price');
const btcInput = document.getElementById('btc-input');
const btcValueInUsd = document.getElementById('estimated-total');

async function getBtcPrice() {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', BTC_API_URL);
    xhr.responseType = 'json';

    xhr.onload = () => {
      if (xhr.status === 200) {
        const price = xhr.response?.bitcoin?.usd;
        if (price != null) {
          priceElement.textContent = USD_FORMATTER.format(price);
          resolve(price);
        } else {
          reject(new Error('Price missing'));
        }
      } else {
        reject(new Error('HTTP ' + xhr.status));
      }
    };

    xhr.onerror = () => reject(new Error('Network error'));
    xhr.send();
  });
}

async function calculateBtcValue() {
  try {
    const currentPrice = await getBtcPrice();
    const btcAmount = parseFloat(btcInput.value) || 0;
    btcValueInUsd.textContent = USD_FORMATTER.format(btcAmount * currentPrice);
  } catch (err) {
    btcValueInUsd.textContent = '$0.00';
    console.error(err);
  }
}

async function refreshPrice() {
  await calculateBtcValue();
  if (priceElement.textContent !== 'Error fetching price') {
    alert('Price refreshed!');
  }else {
    alert('Failed to refresh price.');
  }
}

getBtcPrice();