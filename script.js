async function getBtcPrice() {
  const priceElement = document.getElementById('current-price');

  try {
    const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
    const data = await response.json();
    const price = data.bitcoin.usd;

    priceElement.textContent = new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);

  } catch (error) {
    priceElement.textContent = 'Error fetching price';
  }

}

getBtcPrice();