# Currency Converter 🌍💱

A clean, responsive **Currency Converter** web application built using **HTML, CSS, and vanilla JavaScript**.  
It allows users to convert between global currencies using **live exchange rates** from the free [open.er-api.com](https://open.er-api.com/) service.

## 🚀 Features

- 🔁 **Convert between global currencies**
  - Dropdowns are populated dynamically from the API (no hard-coded list).
- 🎯 **Auto-detect local currency**
  - Detects user’s local currency automatically.
- ⇄ **Swap button**
  - One-click swap between “From” and “To” currencies.
- 📊 **Live exchange rate display**
  - Shows the exact rate used, e.g. `1 USD = 83.4200 INR`.
- 🌐 **Supports 160+ currencies**
- 🎨 **Polished UI**
  - Gradient background, clean layout, shadows, responsive design.

## 🛠️ Tech Stack

- **HTML5** – Structure and layout  
- **CSS3** – Styling & UI  
- **JavaScript (ES6)** – Logic, API calls  
- **API:** https://open.er-api.com/v6/latest  
- **Editor:** Visual Studio Code  

## 📂 Project Structure

```text
currency-converter/
│
├── index.html      # Main UI
├── style.css       # Design & styles
└── script.js       # Logic & API calls
```

## ▶️ How to Run the Project

1. Download or clone the project.
2. Open it in VS Code.
3. Open `index.html` in your browser OR use Live Server (recommended).
4. Enter amount → choose currencies → click Convert.

You will see:
- Converted result
- Exact exchange rate
- Auto-selected local currency
- Swap feature working

## 🔍 How It Works (Logic)

### On page load:
- App fetches all currencies from API
- Dropdowns are filled dynamically

### Defaults:
- From = USD
- To = detected local currency (or INR/EUR fallback)

### When converting:
1. Validates the amount
2. If same currency: returns 1:1
3. Else:
   - Fetches latest/{from} from API
   - Computes: convertedAmount = amount * rate
   - Displays conversion and rate line

### Swap button:
- Swaps only dropdown values
- Clears previous results

### Error handling:
- API errors
- Network issues
- Invalid input

## 🌈 Future Enhancements

- 📜 Recent conversion history
- 💾 Save last used values (LocalStorage)
- 📅 Historical exchange rate charts
- 🧮 Bulk/multi-currency conversion
- 🪙 Cryptocurrency conversion
- 🌐 Multi-language interface

## 💡 Use Cases

- ✈️ Travellers – quick currency checking
- 💼 Freelancers – convert international payments
- 🎓 Students – learn APIs & JavaScript
- 🛒 Online shoppers – check price in local currency

## 👨‍💻 Author

**DIVYA**  
📧 Email: [divyapalanisamy1305@gmail.com](mailto:divyapalanisamy1305@gmail.com)  
🔗 GitHub: [@divyap1305](https://github.com/divyap1305)  
💼 LinkedIn: [Divya P](https://www.linkedin.com/in/divya-p-401476291/)

