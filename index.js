import getStockData from './fakeStockAPI.mjs'

const nameH2 = document.getElementById("name-h2")
const symbolH2 = document.getElementById("symbol-h2")
const priceH2 = document.getElementById("price-h2")
const timeH2 = document.getElementById("time-h2")

let previousStockPrice = getStockData().price
priceH2.textContent += previousStockPrice
nameH2.textContent += getStockData().name
symbolH2.textContent += getStockData().sym
timeH2.textContent += getStockData().time

function renderStockTicker() {
  const currentStockPrice = getStockData().price
  priceH2.textContent = `Price: ${currentStockPrice}`
  timeH2.textContent = `Time: ${getStockData().time}`
  if (previousStockPrice === currentStockPrice) {
    priceH2.textContent += ` ➡️`
  } else if (previousStockPrice < currentStockPrice) {
    priceH2.textContent += ` ⬆️`
  } else {
    priceH2.textContent += ` ⬇️`
  }
  previousStockPrice = currentStockPrice
}

setInterval(renderStockTicker, 1500)

