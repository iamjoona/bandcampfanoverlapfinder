# Bandcamp Fan Overlap Finder

A tool that helps DJs and music enthusiasts discover new music by analyzing shared fan bases across different Bandcamp tracks and albums. The tool identifies users who have purchased multiple tracks from your selection, helping you find curators with similar music taste.

Available in two versions:
- **CLI Version**: Python-based command-line tool
- **Web Version**: Modern web interface built with SvelteKit

## Core Features
🔍 Fan Base Analysis: Compare supporter lists between multiple Bandcamp tracks/albums  
👥 Overlap Detection: Find users who have purchased multiple tracks from your selection  
🔗 Profile Discovery: Get direct links to music collectors' public profiles  
⚡ Batch Processing: Analyze multiple tracks simultaneously  
📊 Simple Interface: Easy-to-use command line tool or modern web UI

## How It Works
- Input two to 5 Bandcamp track/album URLs
- The tool scrapes the "supported by" sections
- Identifies fans who appear across multiple tracks
- Returns a list of overlapping fans with their profile links

## Use Cases
- DJs looking to discover new music through dedicated collectors
- Labels researching active music buyers in their genre
- Artists finding potential fans based on similar music purchases

---

## CLI Version

### Installation

1. Clone the repository:

```bash
git clone https://github.com/iamjoona/bandcampfanoverlapfinder.git
cd bandcampfanoverlapfinder
```

2. Create and activate a virtual environment:

```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```


3. Install required packages:


```bash
python src/main.py
```


## Usage
1. Make sure your virtual environment is activated
2. Run the script:

``  python src/main.py  ``

3. Enter Bandcamp URLs when prompted (minimum 2, maximum 5)
- URLs should be album or track pages (e.g., artist.bandcamp.com/album/album-name or artist bandcamp.com/track/track-name)
- Type 'done' when you've entered all URLs you want to compare
- Press Ctrl+C at any time to exit

Example URLs:
https://artist.bandcamp.com/album/album-name
https://another-artist.bandcamp.com/track/track-name

*The script will:*

- Validate your URLs
- Fetch fan information from each URL
- Compare fan lists to find overlapping supporters
- Display results with links to fan profiles

### Example Output

    Overlapping Fans Found:
    ==================================================

    Fan: username1
    Profile: https://bandcamp.com/username1
    Found in 3 tracks:
    • Album One
    • Album Two
    • Album Three
    ----------------------------------------

    Fan: username2
    Profile: https://bandcamp.com/username2
    Found in 2 tracks:
    • Album One
    • Album Two
    ----------------------------------------

---

## Web Version

The web version provides a beautiful, user-friendly interface built with SvelteKit. All the functionality of the CLI is available through an intuitive web interface.

### Installation

1. Navigate to the web directory:

```bash
cd web
```

2. Install dependencies:

```bash
npm install
```

### Usage

1. Start the development server:

```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:5173`

3. Enter 2-5 Bandcamp URLs in the input fields

4. Click "Find Overlapping Fans" to analyze

5. View the results with:
   - Number of overlapping fans found
   - Total fans analyzed
   - Detailed fan cards with profile links
   - List of tracks each fan supported

### Building for Production

To build the web app for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

### Features

- 🎨 Modern, responsive UI with gradient design
- ⚡ Real-time analysis with loading indicators
- 🔍 Input validation and error handling
- 📱 Mobile-friendly interface
- 🔗 Direct links to fan profiles and tracks
- 📊 Visual statistics display

---

## Requirements

### CLI Version
- Python 3.8 or higher
- Internet connection
- Required packages (installed via requirements.txt):
    - requests
    - beautifulsoup4
    - stealth-requests

### Web Version
- Node.js 18 or higher
- npm or yarn
- Internet connection
- Required packages (installed via npm):
    - SvelteKit
    - cheerio

### Troubleshooting
- If you get a 403 error, wait a few minutes before trying again
- Make sure URLs are valid Bandcamp album or track pages
- Check your internet connection if requests fail
- Ensure your Python version is compatible

### Licence
MIT


**Note**
This tool respects Bandcamp's terms of service and only accesses publicly available information. Please use responsibly and in accordance with Bandcamp's rate limiting guidelines.