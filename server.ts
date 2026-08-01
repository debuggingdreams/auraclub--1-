import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { ALL_PRODUCTS } from './src/data/products';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '20mb' }));

  // Helper to lazily initialize Gemini AI SDK
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', brand: 'AURACLUB', time: new Date().toISOString() });
  });

  // GET /api/products
  app.get('/api/products', (req, res) => {
    const { category, gender, style, query } = req.query;
    let filtered = [...ALL_PRODUCTS];

    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }
    if (gender && gender !== 'all') {
      filtered = filtered.filter(p => p.gender === gender || p.gender === 'unisex');
    }
    if (style && style !== 'all') {
      filtered = filtered.filter(p =>
        p.styleCollections.some(s => s.toLowerCase() === (style as string).toLowerCase())
      );
    }
    if (query && typeof query === 'string' && query.trim()) {
      const q = query.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    res.json(filtered);
  });

  // GET /api/products/:id
  app.get('/api/products/:id', (req, res) => {
    const product = ALL_PRODUCTS.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  // POST /api/gemini/style-dna - Analyze User Style, Moodboard or Selfie using Gemini 3.6 Flash
  app.post('/api/gemini/style-dna', async (req, res) => {
    try {
      const { answers, imageBase64 } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback default style profile if GEMINI_API_KEY is not configured
        return res.json({
          archetype: 'The Quiet Architect',
          tagline: 'Refined structure, tactile luxury, and effortless posture.',
          description: 'Your aesthetic favors timeless tailored cuts, pure organic materials, and clean monochrome palettes punctuated with warm metallic accents.',
          colorPalette: [
            { name: 'Oatmeal Parchment', hex: '#EAE3D2' },
            { name: 'Obsidian Noir', hex: '#111111' },
            { name: 'Warm Beige', hex: '#C19A6B' },
            { name: 'Smoked Amber', hex: '#B8860B' }
          ],
          fashionPreferences: ['Tailored Outerwear', 'Pure Cashmere', 'Minimal Leather', 'Gold Accents'],
          luxuryLevel: 'Subtle & Refined',
          silhouettes: ['Architectural Boxy', 'Fluid Draped', 'High-Waist Trousers'],
          materials: ['Mongolian Cashmere', 'Mulberry Silk', 'Normandy Linen', 'Full-Grain Leather'],
          personalityTraits: ['Serene', 'Decisive', 'Sophisticated', 'Artistic'],
          favoriteCollections: ['Old Money', 'Quiet Luxury', 'Minimalist', 'Clean Girl'],
          recommendedProductIds: ['ac-w-001', 'ac-w-002', 'ac-snk-001', 'ac-prf-001', 'ac-acc-002']
        });
      }

      const promptText = `You are the Master Creative Director and AI Fashion Stylist for AURACLUB luxury fashion.
Analyze the user's style inputs and generate a custom AI Style DNA Profile.
User Questionnaire Answers: ${JSON.stringify(answers || {})}

Return a valid JSON object matching this schema:
{
  "archetype": "string (e.g. The Quiet Architect, The Avant-Garde Minimalist, The Riviera Romantic, The Techwear Vanguard)",
  "tagline": "string (short poetic fashion mantra)",
  "description": "string (2-3 sentences analyzing their personal vibe, presence, and proportions)",
  "colorPalette": [{"name": "string", "hex": "#HEX"}],
  "fashionPreferences": ["string", "string"],
  "luxuryLevel": "Subtle & Refined | Statement Luxury | Effortless High-Street | Avant-Garde",
  "silhouettes": ["string", "string"],
  "materials": ["string", "string"],
  "personalityTraits": ["string", "string"],
  "favoriteCollections": ["Old Money", "Quiet Luxury", "Minimalist", "Streetwear", "Clean Girl"],
  "recommendedProductIds": ["ac-w-001", "ac-w-002", "ac-snk-001", "ac-prf-001"]
}`;

      let contents: any = promptText;
      if (imageBase64) {
        contents = {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: imageBase64.replace(/^data:image\/\w+;base64,/, '') } },
            { text: promptText }
          ]
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const resultText = response.text || '';
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } catch (err: any) {
      console.error('Style DNA Error:', err);
      res.json({
        archetype: 'The Quiet Architect',
        tagline: 'Refined structure, tactile luxury, and effortless posture.',
        description: 'Your aesthetic favors timeless tailored cuts, pure organic materials, and clean monochrome palettes punctuated with warm metallic accents.',
        colorPalette: [
          { name: 'Oatmeal Parchment', hex: '#EAE3D2' },
          { name: 'Obsidian Noir', hex: '#111111' },
          { name: 'Warm Beige', hex: '#C19A6B' }
        ],
        fashionPreferences: ['Tailored Outerwear', 'Pure Cashmere', 'Minimal Leather'],
        luxuryLevel: 'Subtle & Refined',
        silhouettes: ['Architectural Boxy', 'Fluid Draped'],
        materials: ['Mongolian Cashmere', 'Mulberry Silk'],
        personalityTraits: ['Serene', 'Decisive', 'Sophisticated'],
        favoriteCollections: ['Old Money', 'Quiet Luxury', 'Minimalist'],
        recommendedProductIds: ['ac-w-001', 'ac-w-002', 'ac-snk-001', 'ac-prf-001']
      });
    }
  });

  // POST /api/gemini/outfit-builder - AI 7-piece Outfit Generator using Gemini 3.6 Flash
  app.post('/api/gemini/outfit-builder', async (req, res) => {
    try {
      const { seedProductId, prompt } = req.body;
      const ai = getGeminiClient();

      const seedItem = ALL_PRODUCTS.find(p => p.id === seedProductId) || ALL_PRODUCTS[0];

      if (!ai) {
        return res.json({
          title: `The ${seedItem.name.split(' ')[0]} Ensemble`,
          styleCategory: seedItem.styleCollections[0] || 'Quiet Luxury',
          editorialNote: `Curated around the ${seedItem.name}, combining fluid textures with structured accent hardware.`,
          recommendedProductIds: ['ac-w-001', 'ac-w-002', 'ac-snk-001', 'ac-acc-001', 'ac-acc-002', 'ac-acc-003', 'ac-prf-001'],
          luxuryVersion: {
            title: 'Atelier Bespoke Edition',
            price: seedItem.price * 2.5,
            description: 'Hand-sewn 24K gold dipped closures and Italian crocodile trim.'
          },
          budgetVersion: {
            title: 'Resort Essential Edition',
            price: Math.round(seedItem.price * 0.8),
            description: 'Streamlined organic cotton blend version.'
          },
          seasonalVersion: {
            title: 'Autumn Velvet Shift',
            price: Math.round(seedItem.price * 1.3),
            description: 'Layered with cashmere wrap coat and smoked vanilla scent notes.'
          }
        });
      }

      const promptText = `You are the Lead Stylist at AURACLUB fashion brand.
Seed Item: "${seedItem.name}" (${seedItem.category}, ${seedItem.styleCollections.join(', ')})
User Styling Wish: "${prompt || 'Assemble a complete high-fashion 7-piece editorial outfit'}"

Available products in catalog:
${ALL_PRODUCTS.map(p => `- ID: ${p.id} | Name: ${p.name} | Category: ${p.category} | Styles: ${p.styleCollections.join(', ')} | Price: $${p.price}`).join('\n')}

Select exactly 7 product IDs from the catalog that create an effortless, high-fashion complete outfit (Top, Bottom, Sneakers/Footwear, Accessories, Bag, Jewelry, Perfume).

Return JSON format matching:
{
  "title": "string (Creative luxury outfit name)",
  "styleCategory": "string",
  "editorialNote": "string (Why these pieces harmonize together)",
  "recommendedProductIds": ["id1", "id2", "id3", "id4", "id5", "id6", "id7"],
  "luxuryVersion": { "title": "string", "price": 0, "description": "string" },
  "budgetVersion": { "title": "string", "price": 0, "description": "string" },
  "seasonalVersion": { "title": "string", "price": 0, "description": "string" }
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: promptText,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.6,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Outfit Builder Error:', err);
      res.json({
        title: 'The Riviera Ensemble',
        styleCategory: 'Quiet Luxury',
        editorialNote: 'Curated to capture effortless grace, fluid silk movement, and warm gold accents.',
        recommendedProductIds: ['ac-w-001', 'ac-w-002', 'ac-snk-001', 'ac-acc-001', 'ac-acc-002', 'ac-acc-003', 'ac-prf-002'],
        luxuryVersion: { title: 'Monaco Bespoke', price: 3800, description: 'Handcrafted crocodile frame bag and 24K vermeil.' },
        budgetVersion: { title: 'Essential Edition', price: 1250, description: 'Organic cotton crepe blend.' },
        seasonalVersion: { title: 'Autumn Layered', price: 2100, description: 'Cashmere wrap coat layer.' }
      });
    }
  });

  // POST /api/gemini/fashion-concierge - Live AI Stylist Chat
  app.post('/api/gemini/fashion-concierge', async (req, res) => {
    try {
      const { message, history } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          reply: `At AURACLUB, we believe true style begins with personal presence. For your request ("${message}"), I recommend exploring our Cashmere Trench Coat paired with the Soft Nappa Crescent Bag and AURA 01 Smoked Vanilla fragrance.`
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `You are the Head Fashion Concierge & Personal Stylist for AURACLUB ("Effortless Style. Personal Presence. Wear the Vibe.").
Provide ultra-refined, warm, expert fashion styling guidance. Suggest specific AURACLUB items (Cashmere Trench, Silk Column Dress, Nappa Crescent Bag, Velvet Suede Fragrance, Vibe Runner Leather Sneakers) in a elegant magazine editorial tone. Keep answers under 120 words.

User asks: "${message}"`,
        config: {
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text || 'Allow us to curate your effortless presence.' });
    } catch (err: any) {
      res.json({ reply: 'Allow us to curate your effortless presence. Our stylists recommend our signature Cashmere Trench and Nappa Leather Crescent Bag.' });
    }
  });

  // Order Submission & Tracking Mock API
  const ordersDatabase: Record<string, any> = {};

  app.post('/api/orders', (req, res) => {
    const { items, subtotal, shipping, tax, total, shippingAddress } = req.body;
    const orderId = 'AC-' + Math.floor(100000 + Math.random() * 900000);
    const trackingNumber = 'TRK' + Math.floor(100000000 + Math.random() * 900000000);

    const now = new Date();
    const estDate = new Date();
    estDate.setDate(now.getDate() + 3);

    const orderData = {
      id: orderId,
      date: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items,
      subtotal,
      shipping,
      tax,
      total,
      status: 'Processing',
      trackingNumber,
      carrier: 'AURACLUB Express Courier',
      estimatedDelivery: estDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      shippingAddress,
      timeline: [
        { title: 'Order Confirmed & Payment Verified', date: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
        { title: 'Preparing in Atelier Paris', date: 'In Progress', completed: false },
        { title: 'Dispatched with Express Courier', date: 'Pending', completed: false },
        { title: 'Delivered to Doorstep', date: estDate.toLocaleDateString(), completed: false }
      ]
    };

    ordersDatabase[trackingNumber] = orderData;
    ordersDatabase[orderId] = orderData;

    res.json({ success: true, order: orderData });
  });

  app.get('/api/orders/:idOrTracking', (req, res) => {
    const key = req.params.idOrTracking;
    const order = ordersDatabase[key];
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order or tracking number not found' });
    }
  });

  // Mount Vite middleware in development mode
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AURACLUB Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
