# Earth Mining Analyzer

A full-stack web application that provides proactive environmental impact assessment for potential mining sites using AI-powered analysis.

## 📁 Project Structure

```
Bram-25/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All CSS styles
├── js/
│   ├── config.env.js       # Environment variables (API keys) - GITIGNORED
│   ├── config.env.js.example  # Example file (copy to config.env.js)
│   ├── config.js           # Configuration (settings, fallbacks)
│   ├── data.js             # Mineral data generation
│   ├── api.js              # API calls (Geocoding, Gemini)
│   ├── ui.js               # UI display functions
│   ├── map.js              # Map initialization and interactions
│   └── app.js              # Main application logic
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## 🚀 Quick Start

1. **Setup Environment Variables**
   ```bash
   # Copy the example file
   cp js/config.env.js.example js/config.env.js
   
   # Edit js/config.env.js and add your API keys
   ```

2. **Open `index.html`** in your web browser
   - No server required - works directly from file system
   - All dependencies are loaded from CDN

## 🔧 Configuration

### Environment Variables

Edit `js/config.env.js` (this file is gitignored):
```javascript
const ENV_CONFIG = {
    GEMINI_API_KEY: 'your-gemini-api-key-here'
};
```

### Other Settings

Edit `js/config.js` to update:
- Map settings
- Gemini model preferences
- API endpoints

## 🎯 Usage

1. Click anywhere on the map
2. Wait for analysis (2-3 seconds)
3. View AI-generated risk assessment

## 📝 File Descriptions

### `index.html`
- Main HTML structure
- Loads all CSS and JavaScript modules
- Loads environment config first (if exists)

### `css/styles.css`
- All styling and animations
- Dark theme design
- Responsive layout

### `js/config.env.js` ⚠️ **GITIGNORED**
- API keys and sensitive data
- **DO NOT commit this file**
- Copy from `config.env.js.example`

### `js/config.js`
- Application configuration
- Model preferences
- Map settings
- Fallback values

### `js/data.js`
- Mineral data generation
- Mock report generation
- Region-based mineral mapping

### `js/api.js`
- Geocoding API calls
- Gemini API integration
- Error handling and fallbacks

### `js/ui.js`
- UI state management
- Result display
- Loading and error states

### `js/map.js`
- Leaflet map initialization
- Click event handling
- No markers (clean interface)

### `js/app.js`
- Main application logic
- Coordinates all modules
- Entry point

## 🔑 API Keys Setup

**IMPORTANT**: The codebase does NOT contain any API keys. You must set up your own.

1. **Get your Gemini API key** from https://makersuite.google.com/app/apikey

2. **Create `js/config.env.js`** (this file is gitignored):
   ```bash
# Copy the example file
cp js/config.env.js.example js/config.env.js

# Then edit js/config.env.js and replace YOUR_GEMINI_API_KEY_HERE with your actual key
```

3. **Your API key is secure** - `js/config.env.js` is in `.gitignore` and will NOT be committed to GitHub

4. **If you don't set up the API key**, the app will use mock data for demonstration

## 🎨 Features

- ✅ **Clean UI**: No zoom controls, no markers
- ✅ **Accurate Coordinates**: Leaflet provides precise lat/lon
- ✅ **AI-Powered Analysis**: Gemini AI generates risk assessments
- ✅ **Real-Time Geocoding**: Automatic location name detection
- ✅ **Organized Code**: Modular file structure
- ✅ **Secure**: API keys in gitignored file

## 🛠️ Customization

- **Styles**: Edit `css/styles.css`
- **Configuration**: Edit `js/config.js`
- **API Keys**: Edit `js/config.env.js` (gitignored)
- **Functionality**: Edit respective module files

---

**Built for proactive, sustainable mining exploration** ⛏️🌱