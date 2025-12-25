# Weather App

A responsive, feature-rich weather application that displays current weather conditions and 5-day forecasts for cities worldwide. Built with vanilla JavaScript, HTML, and Tailwind CSS.

## Features

- 🌍 **Search by City**: Enter any city name to get current weather and forecast
- 📍 **Current Location**: Get weather for your current location using browser geolocation
- 📅 **5-Day Forecast**: View weather predictions for the next 5 days
- 🌡️ **Temperature Toggle**: Switch between Celsius and Fahrenheit
- 📋 **Recent Cities**: Quick access to recently searched cities (stored in localStorage)
- ⚠️ **High Temperature Warning**: Automatic alert when temperature exceeds 40°C
- 🌧️ **Dynamic Backgrounds**: Rain-themed background when weather condition is "Rain"
- 📱 **Responsive Design**: Optimized for iPhone SE, iPad Mini, and desktop screens
- 🚨 **Error Handling**: User-friendly error messages for failed API requests

## Screenshots

The app features a clean, modern interface with:
- Search input and action buttons
- Today's weather display with temperature and conditions
- 5-day forecast cards with weather icons
- Error notifications and warning modals

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenWeatherMap API key (free tier available)

### Getting an API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Generate a new API key
5. Copy your API key

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd weather_app
   ```

2. **Add your API key**
   - Open `script.js`
   - Replace the `apiKey` constant on line 2 with your OpenWeatherMap API key:
   ```javascript
   const apiKey = "YOUR_API_KEY_HERE";
   ```

3. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local development server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```
   - Navigate to `http://localhost:8000` in your browser

## Usage

### Searching for Weather

1. **By City Name**:
   - Enter a city name in the search input field
   - Click the "Search" button
   - View current weather and 5-day forecast

2. **By Current Location**:
   - Click the "Current Location" button
   - Allow location access when prompted by your browser
   - Weather data will automatically load for your location

3. **From Recent Cities**:
   - Select a city from the "Recent Cities" dropdown
   - The app will automatically fetch weather for that city
   - Recent cities are saved automatically and persist between sessions

### Temperature Unit Toggle

- Click the "Toggle °C / °F" button to switch between Celsius and Fahrenheit
- The conversion uses the stored Celsius value for accuracy

### Features Explained

- **High Temperature Warning**: If the temperature exceeds 40°C, a warning modal will automatically appear
- **Rain Background**: When the weather condition is "Rain", the page background changes to a rain-themed image
- **Error Messages**: If an API request fails, an error notification appears in the top-right corner with details

## File Structure

```
weather_app/
├── index.html      # Main HTML file with UI structure
├── script.js       # JavaScript logic and API integration
├── style.css       # Additional CSS (currently unused - styles in HTML)
└── readme.md       # This file
```

## API Integration

This app uses the OpenWeatherMap API:

- **Current Weather API**: `https://api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast API**: `https://api.openweathermap.org/data/2.5/forecast`

### API Parameters

- `q`: City name (for city search)
- `lat` / `lon`: Coordinates (for location-based search)
- `appid`: Your API key
- `units`: `metric` (for Celsius temperatures)

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

The app is optimized for:

- **iPhone SE**: ≤375px (portrait)
- **iPhone SE Landscape**: 376px - 667px
- **iPad Mini**: 668px - 768px (portrait)
- **iPad Mini Landscape**: 769px - 1024px
- **Desktop**: >1024px

## LocalStorage

The app uses browser localStorage to store:
- Recent cities list (up to 10 cities)
- Data persists between browser sessions

## Error Handling

All API calls are wrapped in try/catch blocks with:
- HTTP status code checking
- API error response handling
- User-friendly error messages displayed in a notification
- Console logging for debugging

## Customization

### Changing the Rain Background

Edit the `.rain-background` class in `index.html` (line 14-20) to change the background image URL:

```css
.rain-background {
  background-image: url('YOUR_IMAGE_URL_HERE');
  /* ... other properties ... */
}
```

### Adjusting Maximum Recent Cities

Change the `MAX_RECENT_CITIES` constant in `script.js` (line 8):

```javascript
const MAX_RECENT_CITIES = 10; // Change this number
```

### Modifying Temperature Warning Threshold

Edit the condition in `renderTodayWeather()` function in `script.js` (line 26):

```javascript
if (currentTempC > 40) { // Change 40 to your desired threshold
  showTempModal();
}
```

## Troubleshooting

### API Key Issues

- **Error: "Invalid API key"**: Make sure you've replaced the placeholder API key with your own
- **Error: "API key not activated"**: Wait a few minutes after generating your key, as it may take time to activate

### Location Services

- **"Geolocation not supported"**: Your browser may not support geolocation, or you may need to enable location permissions
- **"Failed to get location"**: Check browser location permissions and ensure you've allowed access

### Network Issues

- **"Failed to load weather"**: Check your internet connection
- **CORS errors**: If running locally, ensure you're using a local server (not opening the file directly)

## Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Styling and responsive design
- **JavaScript (ES6+)**: Application logic and API integration
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **OpenWeatherMap API**: Weather data source
- **Browser APIs**: Geolocation API, LocalStorage API

## License

This project is open source and available for personal and educational use.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons and images from OpenWeatherMap
- Built with [Tailwind CSS](https://tailwindcss.com/)

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review the browser console for error messages
3. Verify your API key is valid and active
4. Ensure you have an active internet connection

---

**Note**: Remember to keep your API key secure. For production deployments, consider using environment variables or a backend proxy to protect your API key.

