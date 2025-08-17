function changePrice() {
  // Example: increase price by 1 QR each click
  let priceElement = document.getElementById("price");
  let currentPrice = parseInt(priceElement.innerText);
  priceElement.innerText = currentPrice + 1;
}
