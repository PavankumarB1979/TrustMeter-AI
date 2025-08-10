// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const SERPAPI_KEY = process.env.SERPAPI_KEY;

console.log('Using SerpApi Key:', SERPAPI_KEY); // Log once on start

app.use(cors());
app.use(express.json());

// Fetch products from eBay via SerpApi
app.get('/api/products', async (req, res) => {
  const query = req.query.q?.toString();

  if (!query || query.length <= 2) {
    return res.json([]);
  }

  try {
    const response = await axios.get('https://serpapi.com/search.json', {
      params: {
        engine: 'ebay',
        ebay_domain: 'ebay.com',
        _nkw: query,
        api_key: SERPAPI_KEY,
      },
    });

    const data = response.data;
    console.log('SerpApi raw response:', JSON.stringify(data, null, 2));

    // Try shopping_results → organic_results → ads
    const ebayResults =
      data.shopping_results ??
      data.organic_results ??
      data.ads ??
      [];

    if (!ebayResults.length) {
      console.warn('No products found in SerpApi response.');
    }

    // Normalize product shape
    const products = ebayResults.map((item, index) => ({
      id: item.product_id || item.position?.toString() || item.title || `item-${index}`,
      title: item.title || 'Untitled',
      price: parseInt(item.price?.raw?.replace(/[^\d]/g, '')) || 0,
      imageUrl: item.thumbnail || item.image || '',
      link: item.link || '',
    }));

    res.json(products);
  } catch (error) {
    console.error('Error fetching products from SerpApi:', error.message);
    if (error.response) {
      console.error('SerpApi response data:', error.response.data);
    }
    res.status(500).json({ error: 'Failed to fetch products from eBay' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
