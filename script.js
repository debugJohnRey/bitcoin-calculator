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
  try {
    const response = await fetch(BTC_API_URL);
    const data = await response.json();
    const price = data.bitcoin.usd;

    priceElement.textContent = USD_FORMATTER.format(price);
    return price;
  } catch (error) {
    console.error('Failed to fetch BTC price:', error);
    priceElement.textContent = 'Error fetching price';
    return null;
  }
}

async function calculateBtcValue() {
  const currentPrice = await getBtcPrice();

  const btcAmount = parseFloat(btcInput.value) || 0;
  const totalValue = btcAmount * currentPrice;

  btcValueInUsd.textContent = USD_FORMATTER.format(totalValue);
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