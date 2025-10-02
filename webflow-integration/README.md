# Wattiva Calculator - Webflow Integration

This directory contains ready-to-use files for integrating the Wattiva EV earnings calculator into your Webflow website.

## 📁 Files

### `wattiva-calculator-embed.html` ⭐ RECOMMENDED
**Perfect for Webflow Embed Elements**
- Compact, optimized for embedding
- Copy-paste ready for Webflow
- Self-contained with inline CSS/JS
- CTA button points to: `https://www.wattiva.sk/#testers-form`

### `wattiva-calculator-widget.html`
**Standalone Complete Page**
- Full standalone calculator page
- Can be hosted separately and embedded via iframe
- Same CTA destination as embed version

## 🚀 Quick Webflow Implementation

### Step 1: Add to Webflow
1. In Webflow Designer, add an **Embed** element
2. Copy the entire content from `wattiva-calculator-embed.html`
3. Paste into the Embed element
4. Publish your site

### Step 2: Test
- Calculator works immediately
- CTA button redirects to testers form
- Fully responsive on all devices

## ✅ Features

- **Slovak Language**: "Vypočítaj si svoje príjmy z EV"
- **Testers Form Integration**: CTA button opens `https://www.wattiva.sk/#testers-form`
- **Accurate Calculations**: Same logic as advanced calculator
- **Responsive Design**: Mobile-optimized
- **Wattiva Branding**: Purple gradient theme
- **Analytics Ready**: Google Analytics tracking included

## 🎯 CTA Button Behavior

The "Začni zarábať €X/rok" button:
- Opens the testers form in a new tab
- Preserves user's current page
- Includes analytics tracking if GA is installed

## 🛠️ Customization

To modify the CTA destination, update this line in the JavaScript:
```javascript
window.open('https://www.wattiva.sk/#testers-form', '_blank');
```

## 📱 Mobile Experience

- Touch-friendly sliders
- Responsive button layout
- Optimized typography
- Adapts to any screen size

## 🔧 Technical Details

- **Self-contained**: No external dependencies (except Google Fonts)
- **Lightweight**: <15KB total size
- **Browser compatible**: Works on all modern browsers
- **Conflict-free**: Namespaced to avoid CSS/JS conflicts

## 📊 Analytics

Automatically tracks calculator usage and CTA clicks with Google Analytics if installed:
```javascript
gtag('event', 'wattiva_calculator_click', {
    'estimated_earnings': calculatedAmount
});
```

## 🎉 Result

Professional, engaging calculator that converts visitors into testers by:
1. Showing personalized earning potential
2. Building trust with accurate calculations
3. Driving action with clear CTA to testers form
4. Capturing leads for your beta program

Perfect for landing pages, product pages, or anywhere you want to demonstrate Wattiva's value proposition!