# JCB & Earthmoving Services — React + 3D Frontend

A modern, responsive React + Vite + Tailwind CSS + Three.js 3D website frontend built for a JCB & earthmoving business (basement excavation, soil lifting/loading, plot leveling, and debris shifting).

## Features

- **Interactive 3D JCB Backhoe Loader (Three.js / WebGL):** Drag to rotate 360 degrees, zoom, switch camera presets (Overview, Backhoe Arm, Front Bucket), and toggle live digging animation.
- **Fully Responsive Layout:** Clean mobile, tablet, and desktop layouts with sticky navigation and quick Call / WhatsApp action bar.
- **Easy One-File Customization:** Edit `src/config/businessConfig.js` to set your business name, phone number, WhatsApp number, email, and city/service area.
- **WhatsApp Inquiry Builder:** Clients can select service type, billing preference, site size, and location to generate a pre-filled WhatsApp booking message.

## Quick Start

1. Make sure **Node.js (v18 or higher)** is installed.
2. Extract this ZIP folder and open a terminal inside `jcb-earthmovers-frontend`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Customize Your Business Details

Open `src/config/businessConfig.js` and replace the placeholder values (`[Your Business Name]`, `[+91 XXXXX XXXXX]`, `whatsappRaw`, `[Your City & Nearby Areas]`, etc.) with your real business details.
"# jcb-earthmovers-frontend" 
