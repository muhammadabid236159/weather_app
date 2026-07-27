# 🌦️ Weather App

A simple and responsive Weather Application that fetches real-time weather data using the **OpenWeatherMap API**. Search for any city and instantly view detailed weather information including temperature, humidity, wind speed, and more.

**✨ [Live Demo](https://weather-app-two-phi-32.vercel.app)**

---

## 🚀 Features

- 🔍 **Search by City** - Search weather for any city worldwide
- 🌡️ **Current Temperature** - Real-time temperature display
- ☁️ **Weather Conditions** - Detailed weather descriptions (Cloudy, Rainy, Sunny, etc.)
- 💧 **Humidity Level** - Current humidity percentage
- 🌬️ **Wind Speed** - Wind speed in km/h
- 📊 **Additional Details** - Pressure, Visibility, Feels Like temperature
- 📍 **City & Country Info** - Location information
- ⚡ **Real-time Data** - Updated weather from OpenWeatherMap API
- 📱 **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ❌ **Error Handling** - Clear error messages for invalid cities or connection issues

---

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Responsive styling with gradients and animations
- **JavaScript (ES6)** - Modern async/await API calls
- **Bootstrap 5** - Responsive UI framework
- **Bootstrap Icons** - Beautiful icon library
- **Fetch API** - Asynchronous HTTP requests
- **OpenWeatherMap API** - Real-time weather data provider

---

## 📦 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/muhammadabid236159/weather_app.git
cd weather_app
```

### 2️⃣ Get OpenWeatherMap API Key
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate your API key from the dashboard
4. Copy your API key

### 3️⃣ Add API Key
Create a `.env` file in the project root:
```bash
# .env
VITE_WEATHER_API_KEY=your_api_key_here
```

Or directly update `app.js` (line 23):
```javascript
const apiKey = "your_api_key_here";
```

### 4️⃣ Run the Application

**Option A: Direct in Browser**
```bash
# Simply open index.html in your browser
# or double-click index.html
```

**Option B: Local Server (Recommended)**
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server
```

Then open: `http://localhost:8000`

---

## 💡 How to Use

1. **Enter City Name** - Type any city name (e.g., "London", "Tokyo", "New York")
2. **Search** - Press Enter or click the Search button
3. **View Results** - Weather information displays instantly
4. **Loading State** - Spinner shows while fetching data
5. **Error Handling** - Clear message if city not found or connection issues

### Example Cities to Try:
- 🇵🇰 Islamabad
- 🇬🇧 London
- 🇺🇸 New York
- 🇯🇵 Tokyo
- 🇦🇺 Sydney
- 🇮🇳 Mumbai

---

## 🏗️ Project Structure

```
weather_app/
├── index.html          # Main HTML file
├── app.js              # JavaScript logic with API calls
├── styles.css          # CSS styling
├── .env.example        # Environment variable template
├── .gitignore          # Git ignore rules
├── LICENSE             # MIT License
└── README.md           # This file
```

---

## 📋 API Information

**Base URL:** `https://api.openweathermap.org/data/2.5/weather`

**Query Parameters:**
- `q` - City name
- `appid` - Your API key
- `units=metric` - Temperature in Celsius

**Example Request:**
```
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_KEY&units=metric
```

**Response Data Used:**
- `main.temp` - Current temperature
- `main.feels_like` - Feels like temperature
- `main.humidity` - Humidity percentage
- `main.pressure` - Atmospheric pressure
- `visibility` - Visibility distance
- `wind.speed` - Wind speed
- `weather[0].description` - Weather description
- `weather[0].icon` - Weather icon code
- `sys.country` - Country code

---

## 🎨 UI Components

- **Weather Card** - Main container with gradient background
- **Search Input** - City input field with validation
- **Loading Spinner** - Bootstrap spinner animation
- **Error Alert** - Bootstrap danger alert for errors
- **Weather Display** - Grid layout with weather details
- **Info Boxes** - Individual weather metric boxes with hover effects

---

## 🔒 Security Notes

⚠️ **Important:** Never commit your API key to GitHub!

- Use `.env` files for sensitive data
- Add `.env` to `.gitignore` (already included)
- Use `.env.example` as a template for other developers

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "City not found" error | Check spelling and use English city names |
| No data displays | Verify API key is correct and valid |
| Loading spinner stuck | Check internet connection |
| Blank weather box | Ensure OpenWeatherMap API is accessible |

---

## 🚀 Deployment

### Deploy on Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy on GitHub Pages
1. Push to GitHub
2. Go to Settings → Pages
3. Select main branch as source
4. Your site will be live at `https://username.github.io/weather_app`

### Deploy on Netlify
1. Connect GitHub repository
2. Set build command and deployment folder
3. Deploy automatically on push

---

## 📝 Code Quality

- ✅ JSDoc comments for all functions
- ✅ Error handling with try-catch-finally
- ✅ Responsive design with Bootstrap
- ✅ Modern ES6+ JavaScript
- ✅ Clean and organized code structure
- ✅ Accessibility features (alt text, semantic HTML)

---

## 📚 Learning Resources

- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [Fetch API Guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.0/)
- [JavaScript Async/Await](https://javascript.info/async-await)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Muhammad Abid**
- GitHub: [@muhammadabid236159](https://github.com/muhammadabid236159)
- Portfolio: [weather-app-two-phi-32.vercel.app](https://weather-app-two-phi-32.vercel.app)

---

## ⭐ If you found this helpful, please consider giving it a star!

---

## 🔗 Useful Links

- [Live Demo](https://weather-app-two-phi-32.vercel.app)
- [GitHub Repository](https://github.com/muhammadabid236159/weather_app)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Report Issues](https://github.com/muhammadabid236159/weather_app/issues)

---

**Happy Coding! 🚀**
