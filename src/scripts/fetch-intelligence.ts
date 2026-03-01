import Parser from 'rss-parser';
import Groq from 'groq-sdk';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { EXPANDED_CITIES } from '../data/expandedCities';

// Ensure __dirname works in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY || 'dummy_key', // Handled below
});

const RSS_FEEDS = [
    // Generic India news feeds for MVP (Replace with specific feeds for production)
    'https://timesofindia.indiatimes.com/rssfeedstopstories.cms',
    'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml',
    'https://www.thehindu.com/news/national/feeder/default.rss',
];

interface RawNews {
    title: string;
    snippet: string;
    source: string;
    pubDate: string;
}

const parser = new Parser();

async function fetchNews(): Promise<RawNews[]> {
    const news: RawNews[] = [];
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago

    console.log(`📡 Fetching live news from ${RSS_FEEDS.length} sources...`);

    for (const url of RSS_FEEDS) {
        try {
            const feed = await parser.parseURL(url);
            feed.items?.forEach((item) => {
                if (!item.title || !item.pubDate) return;
                const pubDate = new Date(item.pubDate);
                if (pubDate > cutoff) {
                    news.push({
                        title: item.title,
                        snippet: (item.contentSnippet || item.content || '').substring(0, 500),
                        source: feed.title || 'News Feed',
                        pubDate: pubDate.toISOString()
                    });
                }
            });
        } catch (e) {
            console.warn(`⚠️ Failed to parse ${url}: ${e}`);
        }
    }

    // Shuffle and take top 30 to limit token usage for free tier
    return news.sort(() => 0.5 - Math.random()).slice(0, 30);
}

const PROMPT_TEMPLATE = `
You are an urban intelligence AI classifying news events for public safety dashboards in India.
Analyze the following news headlines/snippets. Extract only incidents that fall into these categories: crime, disaster, protest, infrastructure, health. Skip purely political or irrelevant news.

Output MUST be a minified JSON array strictly adhering to this schema. Do not include markdown \`\`\`json wrappers in your output. Just the raw array.

[
  {
    "id": "uuid-v4-format",
    "headline": "Clear, concise 5-10 word headline",
    "headlineHindi": "हिंदी में अनुवाद (Hindi translation)",
    "summary": "1 sentence detailed summary",
    "category": "crime|disaster|protest|infrastructure|health",
    "severity": "critical|high|medium|low|info",
    "city": "Name of the Indian city mentioned (must be in English). If NO city is explicitly or implicitly implied, invent one from this list: Delhi, Mumbai, Bengaluru, Chennai, Kolkata or skip the item.",
    "sourceName": "Extracted source or 'Public Media'",
    "sourceTier": 1 (official), 2 (top news), 3 (social media),
    "publishedAt": "ISO datetime string from the input",
    "keywords": ["tag1", "tag2", "tag3"],
    "isActive": true
  }
]

News Items to Analyze:
`;

async function processWithAI(news: RawNews[]) {
    if (!process.env.GROQ_API_KEY) {
        console.warn("⚠️ No GROQ_API_KEY found. Skipping AI categorization and returning mock extraction for demo purposes.");
        return fallbackProcessing(news);
    }

    console.log(`🤖 Sending ${news.length} items to Groq Llama 3 for structured extraction...`);

    const newsText = news.map(n => `- ${n.title} (Date: ${n.pubDate})\n  Snippet: ${n.snippet}`).join('\n\n');

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: PROMPT_TEMPLATE },
                { role: 'user', content: newsText },
            ],
            model: 'llama3-70b-8192',
            temperature: 0.1,
            response_format: { type: 'json_object' }, // Enforces JSON structure if possible, but Groq doesn't always support this param directly so we rely on prompt engineering.
        });

        let jsonStr = chatCompletion.choices[0]?.message?.content || '[]';
        // Clean markdown if present
        jsonStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();

        const parsed = JSON.parse(jsonStr);
        const incidents = Array.isArray(parsed) ? parsed : parsed.incidents || parsed.data || [];

        return assignCoordinates(incidents);
    } catch (err) {
        console.error("❌ AI Processing failed:", err);
        return fallbackProcessing(news);
    }
}

function assignCoordinates(incidents: Record<string, any>[]) {
    const result: Record<string, unknown>[] = [];

    for (const inc of incidents) {
        const cityConfig = EXPANDED_CITIES.find(c => c.name.toLowerCase() === (inc.city || '').toLowerCase());

        let lat = 22.5;
        let lon = 78.5;
        let fallbackCity = 'National';

        if (cityConfig) {
            // Add a small random jitter to the coordinate so markers don't overlap completely (approx 2-5km)
            lat = cityConfig.lat + (Math.random() - 0.5) * 0.05;
            lon = cityConfig.lon + (Math.random() - 0.5) * 0.05;
            fallbackCity = cityConfig.name;
        } else {
            // Pick a random city if unrecognized just for visual demo
            const randomCity = EXPANDED_CITIES[Math.floor(Math.random() * EXPANDED_CITIES.length)];
            lat = randomCity.lat + (Math.random() - 0.5) * 0.05;
            lon = randomCity.lon + (Math.random() - 0.5) * 0.05;
            fallbackCity = randomCity.name;
        }

        result.push({
            id: crypto.randomUUID(), // Valid in modern node
            headline: inc.headline,
            headlineHindi: inc.headlineHindi || inc.headline,
            summary: inc.summary,
            category: inc.category || 'other',
            severity: inc.severity || 'info',
            city: fallbackCity,
            state: cityConfig ? cityConfig.state : 'India',
            lat,
            lon,
            sourceName: inc.sourceName || 'News API',
            sourceTier: inc.sourceTier || 2,
            publishedAt: inc.publishedAt || new Date().toISOString(),
            keywords: inc.keywords || [],
            isActive: true,
            wardName: 'Central District', // stub
            verifiedBy: 0,
        });
    }

    return result;
}

// Fallback logic if API key missing 
function fallbackProcessing(news: RawNews[]) {
    return news.slice(0, 15).map(n => {
        const randomCity = EXPANDED_CITIES[Math.floor(Math.random() * EXPANDED_CITIES.length)];
        const cats = ['crime', 'disaster', 'protest', 'infrastructure', 'health'];
        const sevs = ['critical', 'high', 'medium', 'low', 'info'];

        return {
            id: crypto.randomUUID(),
            headline: n.title,
            headlineHindi: n.title,
            summary: n.snippet,
            category: cats[Math.floor(Math.random() * cats.length)],
            severity: sevs[Math.floor(Math.random() * sevs.length)],
            city: randomCity.name,
            state: randomCity.state,
            lat: randomCity.lat + (Math.random() - 0.5) * 0.05,
            lon: randomCity.lon + (Math.random() - 0.5) * 0.05,
            sourceName: n.source,
            sourceTier: 2,
            publishedAt: n.pubDate,
            keywords: [],
            isActive: true,
        };
    });
}

async function main() {
    const dir = path.join(__dirname, '../../public/data/generated');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const news = await fetchNews();
    const incidents = await processWithAI(news);

    if (incidents.length > 0) {
        fs.writeFileSync(
            path.join(dir, 'latest-incidents.json'),
            JSON.stringify(incidents, null, 2),
            'utf-8'
        );
        console.log(`✅ Success! Generated ${incidents.length} structured incidents mapped to 75+ cities.`);
    } else {
        console.log('⚠️ No incidents generated. Keeping existing data.');
    }
}

main().catch(console.error);
