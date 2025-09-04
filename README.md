# NutriCal AI - Instant Nutrition Analysis

A fast, mobile-first web application that analyzes meal photos and provides instant macronutrient breakdowns using AI. Built with Next.js and Tailwind CSS.

## Features

- 📱 **Mobile-first design** - Optimized for all devices
- 📷 **Image upload & camera capture** - Take photos or upload existing images
- ⚡ **Instant analysis** - Get nutrition data in seconds
- 🎯 **Detailed macros** - Protein, carbs, fat, and total calories
- 🔒 **Privacy-focused** - Images are processed securely
- ✨ **Beautiful UI** - Clean, modern interface with smooth animations

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

### POST /api/analyze

Analyzes uploaded meal images and returns nutrition data.

**Request**: Multipart form data with an image file
**Response**: JSON with nutrition breakdown

```json
{
  "success": true,
  "data": {
    "protein": 28.5,
    "carbs": 45.2,
    "fat": 12.8,
    "calories": 387,
    "confidence": 0.89
  }
}
```

## Development

- **Build**: `npm run build`
- **Start**: `npm start`
- **Lint**: `npm run lint`

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts     # Nutrition analysis API
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main application
└── ...
```

## Future Enhancements

- Real AI nutrition analysis integration
- User accounts and meal history
- Nutritional goal tracking
- Export functionality
- Multiple image analysis
- Food recognition accuracy improvements

## License

MIT License - see LICENSE file for details.