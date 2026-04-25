# 📈 Stock Ticker

A simple real-time **stock ticker simulation** built with **HTML, CSS, and JavaScript (ES Modules)**. This app mimics live stock price updates using a fake API and visual indicators.

---

## 📌 Features

* Simulated real-time stock updates
* Displays:

  * Company name
  * Stock symbol
  * Price
  * Timestamp
* Price trend indicators:

  * ⬆️ Increase
  * ⬇️ Decrease
  * ➡️ No change
* Updates automatically every **1.5 seconds**

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES Modules)

---

## 🚀 How It Works

1. A fake API (`fakeStockAPI.mjs`) generates stock data:

   * Random price
   * Current time
2. The app renders initial stock information
3. Every 1.5 seconds:

   * A new price is generated
   * UI updates automatically
   * Price movement is compared to previous value

---

## 📂 Project Structure

```
stock-ticker/
│
├── index.html        # Main UI
├── styles.css        # Styling
├── index.js          # App logic
└── fakeStockAPI.mjs  # Simulated stock data source
```

---

## ⚙️ Installation & Usage

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/JanisJuska/stock-ticker.git
   ```

2. Open the project folder

3. Open `index.html` in your browser

> ⚠️ Note: Because this project uses ES modules (`type="module"`), it works best when served via a local server (e.g., VS Code Live Server).

---

## 💡 Implementation Details

* Uses `setInterval()` for periodic updates
* Tracks previous price to determine trend direction
* Uses ES module import/export for cleaner structure
* Fake API simulates real-world data fetching

---

## ⚠️ Limitations

* Not connected to a real stock market API
* Prices are randomly generated
* Only one stock is displayed

---

## 🔮 Possible Improvements

* Integrate a real stock API (e.g., Alpha Vantage)
* Add multiple stocks support
* Add charts/graphs for price history
* Add styling for positive/negative changes
* Allow user to select stocks

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 🙌 Acknowledgements

Built as a learning project to practice JavaScript modules, intervals, and dynamic UI updates.
