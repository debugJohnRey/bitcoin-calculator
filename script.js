async function getBtcPrice() {
  try {
    const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
    const data = await response.json();
    const price = data.bitcoin.usd;
    document.getElementById('current-price').textContent = `$${price}`;
  } catch (error) {
    document.getElementById('current-price').textContent = 'Error fetching price';
  }

}

getBtcPrice();