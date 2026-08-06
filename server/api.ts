import { Router, Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const router = Router();

function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// Helper to sanitize json string returned from gemini
function cleanJsonResponse(text: string): string {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return cleaned;
}

// POST /api/ai/generate-theme
router.post('/ai/generate-theme', async (req: Request, res: Response) => {
  try {
    const { eventType, venueStyle, guestCount, budget, vibeDescription, colorPreferences } = req.body;

    const ai = getGenAI();

    if (ai) {
      const prompt = `You are a world-class luxury event designer and decor director for "Decor", an elite event planning platform.
Design a cohesive, stunning, and highly personalized event theme concept based on these details:
- Event Type: ${eventType || 'Wedding'}
- Venue Style: ${venueStyle || 'Garden Glasshouse'}
- Guest Count: ${guestCount || 120}
- Total Budget: $${budget || 25000}
- Vibe / Aesthetics: ${vibeDescription || 'Romantic, celestial, organic elegance'}
- Preferred Color Palette/Notes: ${colorPreferences || 'Champagne gold, deep emerald, ivory'}

Return ONLY valid JSON matching this exact structure:
{
  "themeTitle": "Distinctive Creative Theme Title",
  "tagline": "Poetic short tagline describing the experience",
  "aestheticCategory": "Aesthetic style phrase (e.g. Modern Celestial Botanical)",
  "colorPalette": [
    {"name": "Color Name 1", "hex": "#HEXCODE1", "usage": "Role description (e.g. Stage Backdrop)"},
    {"name": "Color Name 2", "hex": "#HEXCODE2", "usage": "Role description (e.g. Linens & Napkins)"},
    {"name": "Color Name 3", "hex": "#HEXCODE3", "usage": "Role description (e.g. Floral Accents)"},
    {"name": "Color Name 4", "hex": "#HEXCODE4", "usage": "Role description (e.g. Cutlery & Hardware)"},
    {"name": "Color Name 5", "hex": "#HEXCODE5", "usage": "Role description (e.g. Ambient Lighting Glow)"}
  ],
  "decorConcepts": {
    "stageBackdrop": "Detailed description of main stage / focus installation",
    "tableCenterpieces": "Detailed description of high/low table floral & decor arrangements",
    "lightingStrategy": "Specific lighting setup (gobos, uplighting, candlelight, fairy lights)",
    "floralArrangements": "Specific flowers, botanical foliage, and color blending",
    "furnitureLounge": "Lounge seating, velvet couches, cocktail tables layout",
    "entranceInstallation": "Grand entrance welcome arch, signage, photo moment"
  },
  "spatialLayoutNotes": "Layout advice for seating, dance floor, bar placement based on venue style and guest count",
  "dayToNightLightingNotes": "How the ambience transforms from guest arrival to late night",
  "budgetAllocation": [
    {"category": "Floral & Botany", "percentage": 30, "estimatedAmount": 7500, "recommendations": "Advice on floral choices"},
    {"category": "Lighting & FX", "percentage": 15, "estimatedAmount": 3750, "recommendations": "Advice on lighting tech"},
    {"category": "Stage & Backdrops", "percentage": 25, "estimatedAmount": 6250, "recommendations": "Backdrop fabrication notes"},
    {"category": "Furniture & Rentals", "percentage": 20, "estimatedAmount": 5000, "recommendations": "Linens and chairs notes"},
    {"category": "Entrance & Signage", "percentage": 10, "estimatedAmount": 2500, "recommendations": "Stationery and welcome board"}
  ],
  "requiredVendorCategories": ["Floral & Botany", "Lighting & FX", "Stage & Backdrops", "Furniture & Rentals"],
  "moodboardKeywords": ["Celestial", "Warm Glow", "Lush Velvet", "Monstera & Eucalyptus", "Golden Hour"],
  "visualPromptSpec": "High resolution description of the visual scene for graphic rendering"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text || '';
      const parsed = JSON.parse(cleanJsonResponse(responseText));
      return res.json({ success: true, theme: parsed, source: 'ai' });
    }
  } catch (err: any) {
    console.error('Error generating AI theme with Gemini:', err);
    // Fallback to intelligent generator if API call encounters error or missing key
  }

  // Fallback high-quality theme generation logic if API key isn't provided or fails
  const theme = generateFallbackTheme(req.body);
  return res.json({ success: true, theme, source: 'smart-engine' });
});

// POST /api/ai/draft-rfp
router.post('/ai/draft-rfp', async (req: Request, res: Response) => {
  try {
    const { 
      vendorName, 
      vendorCategory, 
      eventTitle, 
      eventType, 
      date, 
      guestCount, 
      location, 
      budgetRange, 
      themeTitle, 
      colorPalette, 
      customNotes, 
      tone 
    } = req.body;

    const ai = getGenAI();

    if (ai) {
      const colorsStr = colorPalette && Array.isArray(colorPalette) 
        ? colorPalette.map((c: any) => `${c.name} (${c.hex})`).join(', ')
        : 'Curated Palette';

      const prompt = `You are a professional event coordinator writing a RFP (Request for Proposal) / Inquiry email to an elite vendor.
Details:
- Vendor Name: ${vendorName || 'Vendor Partner'}
- Vendor Category: ${vendorCategory || 'Floral & Decor'}
- Event Title: ${eventTitle || 'Upcoming Celebration'}
- Event Type: ${eventType || 'Wedding'}
- Event Date: ${date || 'Flexible'}
- Guest Count: ${guestCount || 100}
- Location: ${location || 'Downtown Venue'}
- Target Budget for this Category: ${budgetRange || '$3,000 - $6,000'}
- Theme Concept: ${themeTitle || 'Elegance'}
- Color Palette: ${colorsStr}
- Tone requested: ${tone || 'Professional & Elegant'}
- Additional Custom Requirements: ${customNotes || 'None specified'}

Return ONLY valid JSON:
{
  "subject": "Clear compelling email subject line referencing event date and type",
  "emailBody": "Full structured, courteous, highly detailed RFP email body requesting itemized proposal, availability, and portfolio references."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text || '';
      const parsed = JSON.parse(cleanJsonResponse(responseText));
      return res.json({ success: true, rfp: parsed, source: 'ai' });
    }
  } catch (err) {
    console.error('Error drafting RFP with Gemini:', err);
  }

  // Fallback template builder
  const rfp = generateFallbackRFP(req.body);
  return res.json({ success: true, rfp, source: 'template-engine' });
});

// Helper for fallback theme generation
function generateFallbackTheme(params: any) {
  const { eventType = 'Wedding', venueStyle = 'Garden Glasshouse', budget = 25000, vibeDescription = '' } = params;
  
  const isDarkVibe = vibeDescription.toLowerCase().includes('dark') || vibeDescription.toLowerCase().includes('night') || vibeDescription.toLowerCase().includes('celestial');
  const isMinimal = vibeDescription.toLowerCase().includes('minimal') || vibeDescription.toLowerCase().includes('modern');

  let title = 'Sun-Drenched Botanical Romance';
  let tagline = 'Warm golden light paired with cascading organic flora and champagne textures.';
  let aesthetic = 'Organic Botanical Luxe';
  let colors = [
    { name: 'Warm Alabaster', hex: '#F9F6F0', usage: 'Primary Linens & Drapery' },
    { name: 'Sage Leaf', hex: '#7A8B7B', usage: 'Botanical Foliage & Accents' },
    { name: 'Champagne Gold', hex: '#D4AF37', usage: 'Cutlery & Candleholders' },
    { name: 'Terracotta Clay', hex: '#C86D51', usage: 'Floral Highlights & Ceramics' },
    { name: 'Deep Cypress', hex: '#2C3E35', usage: 'Structure & Outer Framing' }
  ];

  if (isDarkVibe) {
    title = 'Midnight Velvet & Celestial Bronze';
    tagline = 'Deep indigo backdrops illuminated by warm bronze sconces and dramatic starlight gobos.';
    aesthetic = 'Celestial Mood Luxe';
    colors = [
      { name: 'Midnight Indigo', hex: '#121B2D', usage: 'Stage Backdrops & Drapery' },
      { name: 'Brushed Bronze', hex: '#9E7246', usage: 'Table Runners & Hardware' },
      { name: 'Starlight White', hex: '#F4F4F6', usage: 'Ambient Overhead Gobos' },
      { name: 'Dusty Rose', hex: '#C48B9F', usage: 'Soft Floral Contrast' },
      { name: 'Obsidian Slate', hex: '#1E242B', usage: 'Furniture & Structure' }
    ];
  } else if (isMinimal) {
    title = 'Sculptural Minimalist Chic';
    tagline = 'Crisp geometric structures, sculptural floral displays, and monochromatic warmth.';
    aesthetic = 'Modern Architectural Minimal';
    colors = [
      { name: 'Pure Chalk', hex: '#F7F7F7', usage: 'Clean Stage Canvas' },
      { name: 'Charcoal Monolith', hex: '#2A2D34', usage: 'Framing Pillars' },
      { name: 'Warm Cashmere', hex: '#E5DDCB', usage: 'Draped Fabric Accents' },
      { name: 'Muted Brass', hex: '#B89758', usage: 'Lighting Fixtures' },
      { name: 'Olive Leaf', hex: '#556B2F', usage: 'Monstera & Fern Elements' }
    ];
  }

  const numBudget = Number(budget) || 25000;

  return {
    themeTitle: title,
    tagline,
    aestheticCategory: aesthetic,
    colorPalette: colors,
    decorConcepts: {
      stageBackdrop: `Custom 12ft ${aesthetic} installation with multi-tiered backdrop panels, integrated warm LED strip accents, and asymmetrical floral cascades.`,
      tableCenterpieces: 'Alternating high glass pedestals with overflowing greenery and low crystal dish arrangements with pillar candles.',
      lightingStrategy: 'Layered warm ambient dimmable uplighting (2700K), pin-spotting on centerpieces, and delicate fairy light canopies over key areas.',
      floralArrangements: 'Garden roses, ranunculus, white delphinium, and lush eucalyptus leaves crafted into organic unstructured arrangements.',
      furnitureLounge: 'Curved velvet sofa in complementary accent color, marble top cocktail tables, and brushed metallic accent chairs for relaxed socializing.',
      entranceInstallation: 'Architectural welcome arch matching the stage motif with personalized metallic vinyl signage and pillar candle cluster entryway.'
    },
    spatialLayoutNotes: `Designed for seamless flow in a ${venueStyle}. Central dance floor surrounded by alternating round tables and long king banquet tables to maximize guest engagement.`,
    dayToNightLightingNotes: 'Commences with soft natural warm glow during reception, gradually dimming into rich warm pin-spotting and candlelight as evening dinner transitions into evening celebrations.',
    budgetAllocation: [
      { category: 'Floral & Botany', percentage: 32, estimatedAmount: Math.round(numBudget * 0.32), recommendations: 'Focus on impactful head table and entryway arch' },
      { category: 'Lighting & FX', percentage: 18, estimatedAmount: Math.round(numBudget * 0.18), recommendations: 'Prioritize pin-spots for tables and warm perimeter uplighting' },
      { category: 'Stage & Backdrops', percentage: 22, estimatedAmount: Math.round(numBudget * 0.22), recommendations: 'Custom modular wooden framing with re-usable acrylic accents' },
      { category: 'Furniture & Rentals', percentage: 18, estimatedAmount: Math.round(numBudget * 0.18), recommendations: 'Upgrade linen napkins and specialty chargers for tactile luxury' },
      { category: 'Entrance & Signage', percentage: 10, estimatedAmount: Math.round(numBudget * 0.10), recommendations: 'Coordinated welcome board, table cards, and seating chart' }
    ],
    requiredVendorCategories: ['Floral & Botany', 'Lighting & FX', 'Stage & Backdrops', 'Furniture & Rentals'],
    moodboardKeywords: ['Organic Botanicals', 'Warm Candlelight', 'Champagne Linens', 'Architectural Arch', 'Luxe Ambience'],
    visualPromptSpec: `High resolution photorealistic render of an event space styled with ${title}. Warm ambient lighting, high ceilings, lush floral installations in ${colors[1].name} and ${colors[2].name}, crystal candleholders on linen covered tables.`
  };
}

function generateFallbackRFP(params: any) {
  const { 
    vendorName = 'Vendor Partner', 
    vendorCategory = 'Floral & Botany',
    eventTitle = 'Special Event',
    eventType = 'Wedding',
    date = 'TBD',
    guestCount = 100,
    location = 'Venue Location',
    budgetRange = '$3,000 - $6,000',
    themeTitle = 'Custom Theme Concept',
    tone = 'Professional & Elegant'
  } = params;

  const subject = `Inquiry / Request for Proposal: ${eventType} Decor - ${eventTitle} (${date})`;
  
  const body = `Dear ${vendorName} Team,

I hope this message finds you well.

We are currently planning ${eventTitle}, a ${eventType} scheduled for ${date} in ${location} for approximately ${guestCount} guests. We have reviewed your remarkable work in ${vendorCategory} and would love to discuss a potential partnership for this occasion.

We are designing the event around our custom theme concept: "${themeTitle}". For this category, we have allocated an estimated budget of ${budgetRange}.

Specifically, we are looking for proposal options covering:
1. Availability for our date (${date}).
2. Initial pricing & itemized breakdown for decor / installation services in line with our theme aesthetics.
3. Consultation availability for a short discovery call.

Please find attached our overall event vision brief. If available, we would appreciate receiving your initial proposal and portfolio recommendations by next week.

Thank you for your time and expertise, and we look forward to hearing from you soon!

Warm regards,
Event Design & Management Team (Decor Platform)`;

  return { subject, emailBody: body };
}

export default router;
