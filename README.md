# SciHi Certificate Verification Website

An elegant web application for participants to search and download their certificates using fuzzy name matching.

## Features

- 🔍 **Fuzzy Name Matching**: Find certificates even with slight name variations
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- 🎨 **Elegant UI**: Modern design with smooth animations
- ⬇️ **Easy Download**: One-click certificate download
- 🚀 **Fast Performance**: Client-side search for instant results

## Setup Instructions

### 1. Data Preparation

1. **Convert Excel to JSON**:
- Open `excel-converter.html` or `data-entry.html` in your browser
- Copy all data from your Excel sheet (S.No, Name, Grade columns)
- Paste it into the converter
- Download the generated `certificates.json` file (optional for local server use)
- For GitHub Pages, the site uses embedded data in `app.js` and does not need `certificates.json`

2. **Get Google Drive File IDs**:
- Visit your Google Drive folder: https://drive.google.com/drive/folders/1nCasOYjFGQb9gjMYwtxHFnNhlG8YLiwt
- For each certificate image (1.png to 72.png), get the individual file ID
- Update the `getImageIdMap()` function in `app.js` with the actual file IDs

### 2. GitHub Pages Deployment

1. **Create GitHub Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SciHi Certificate Verification"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/scihi-certificates.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository settings
   - Scroll to "Pages" section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

3. **Access Your Website**:
   - Your site will be available at: `https://YOUR-USERNAME.github.io/scihi-certificates/`

### 3. Configuration

#### Update Google Drive File IDs

In `app.js`, update the `getImageIdMap()` function:

```javascript
getImageIdMap() {
  return {
    1: 'actual-file-id-for-1.png',
    2: 'actual-file-id-for-2.png',
    // ... continue for all 72 certificates
    72: 'actual-file-id-for-72.png'
  };
}
```

#### Customize Branding

- Update the title in `index.html`
- Modify colors in `styles.css`
- Change the logo or add your organization's branding

## File Structure

```
├── index.html              # Main HTML file
├── styles.css              # CSS styling
├── app.js                 # JavaScript application (used by the site)
├── script.js              # Old script (not used) — safe to delete
├── certificates.json      # Optional: data file (not needed on GitHub Pages)
├── excel-converter.html   # Utility to convert Excel to JSON
└── README.md             # This file
```

## How It Works

1. **User Input**: Participant enters their name (supports partial/fuzzy matching)
2. **Search**: Application searches through all 72 certificates using Fuse.js
3. **Verification**: Shows the matched certificate for confirmation
4. **Download**: Provides direct download link from Google Drive

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Certificate Images Not Loading
- Ensure Google Drive files are publicly accessible
- Verify file IDs are correct in `getImageIdMap()`
- Check that files are named correctly (1.png to 72.png)

### Search Not Working
- Verify `certificates.json` is properly formatted
- Check browser console for errors
- Ensure all 72 certificates are in the JSON file

### GitHub Pages Not Updating
- Changes can take a few minutes to deploy
- Check the Actions tab in your GitHub repository
- Ensure all files are committed and pushed

## License

MIT License - Feel free to customize for your needs.

## Support

For issues or questions, please check:
1. Browser console for error messages
2. GitHub repository issues
3. Ensure all setup steps were completed correctly