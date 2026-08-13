import { GoogleGenAI, Type } from '@google/genai';
import { AIDraftProfile, IntakeAnswers } from '../types';

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || '';
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

/**
 * AI Listing Agent - Generates professional exporter description, tagline, lot suggestions, and SEO metadata from intake answers.
 */
export async function generateProfileDraft(
  answers: Partial<IntakeAnswers>,
  language: 'en' | 'am' = 'en'
): Promise<AIDraftProfile> {
  const ai = getGeminiClient();

  const systemInstruction = `
You are the AI Listing Agent for EthiopianCoffeeExport.com, a premier B2B platform connecting verified Ethiopian coffee exporters with international green coffee buyers, roasters, and importers.
Your task is to take exporter intake survey answers and produce a polished, highly professional, warm, factual B2B company profile.

STRICT CONSTRAINTS:
1. Tone: Professional, warm, factual, authoritative B2B tone.
2. Accuracy: You MUST NOT invent certifications, awards, capacity figures, or claims not mentioned or implied by the input.
3. If input is in Amharic or English, synthesize into pristine English suitable for international coffee trade.
4. Output MUST be strict JSON matching the schema.
`;

  const prompt = `
Generate an exporter profile draft from these intake details:
Company Name: ${answers.companyName || 'Ethiopian Exporter'}
Year Founded: ${answers.yearFounded || 'N/A'}
Regions: ${(answers.regions || []).join(', ')}
Coffee Formats: ${(answers.formats || []).join(', ')}
Annual Capacity: ${answers.capacityTons || 'N/A'} Metric Tons/Year
Certifications: ${(answers.certifications || []).join(', ')}
Specialty Strengths: ${answers.specialtyStrengths || 'None provided'}
Target Markets: ${answers.exportMarkets || 'Worldwide'}
Key Differentiators: ${answers.keyDifferentiators || 'Direct trade, high quality'}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: {
              type: Type.STRING,
              description: 'Comprehensive company profile overview (max 1200 chars)'
            },
            tagline: {
              type: Type.STRING,
              description: 'Punchy 1-line value proposition statement (max 90 chars)'
            },
            lots: {
              type: Type.ARRAY,
              description: 'Suggested initial coffee lot offerings based on regions and formats',
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  region: { type: Type.STRING },
                  process: { type: Type.STRING, description: 'washed, natural, honey, or other' },
                  grade: { type: Type.STRING, description: 'e.g. G1, G2, G3' },
                  format: { type: Type.STRING, description: 'green, roasted, or ground' },
                  description: { type: Type.STRING }
                },
                required: ['name', 'region', 'process', 'grade', 'format', 'description']
              }
            },
            seo_title: {
              type: Type.STRING,
              description: 'SEO optimized title string'
            },
            seo_description: {
              type: Type.STRING,
              description: 'SEO meta description string'
            }
          },
          required: ['description', 'tagline', 'lots', 'seo_title', 'seo_description']
        }
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text.trim());
      return parsed as AIDraftProfile;
    }
    throw new Error('Empty text in Gemini response');
  } catch (err) {
    console.error('Error calling Gemini for profile draft:', err);
    // Fallback if API key missing or error
    return {
      description: `${answers.companyName || 'The Company'} is an established Ethiopian coffee export house specializing in high-grade green coffee beans from ${
        (answers.regions || ['Yirgacheffe']).join(', ')
      }. Operating with direct-trade values and strict quality control.`,
      tagline: `Exporter of Grade 1 & Specialty Coffees from ${(answers.regions || ['Ethiopia']).join(' & ')}`,
      lots: [
        {
          name: `${answers.regions?.[0] || 'Yirgacheffe'} Grade 1 Washed`,
          region: answers.regions?.[0] || 'Yirgacheffe',
          process: 'washed',
          grade: 'G1',
          format: 'green',
          description: 'Clean floral jasmine aroma with lemony citric acidity and honey body.'
        }
      ],
      seo_title: `${answers.companyName || 'Exporter'} - Ethiopian Coffee Exporter`,
      seo_description: `Direct trade green coffee beans from ${answers.companyName || 'Ethiopian Exporter'}.`
    };
  }
}

/**
 * Inquiry Qualifier - Scores lead quality 1..10, classifies buyer category & extracts structured intent.
 */
export async function qualifyInquiry(inquiryData: {
  buyer_name: string;
  buyer_email: string;
  buyer_company?: string;
  buyer_country: string;
  product_interest?: string;
  volume?: string;
  message: string;
}, exporterName: string) {
  const ai = getGeminiClient();

  const systemInstruction = `
You are the Lead Qualification AI for EthiopianCoffeeExport.com.
Evaluate inbound B2B buyers seeking to purchase green or roasted coffee from Ethiopian exporters.
Score the lead quality from 1 to 10:
- Scores 8-10: Serious B2B roasters/importers seeking full container loads (FCL) or commercial pallet orders with clear business context.
- Scores 4-7: Genuine small roasters or specialty cafes seeking sample bags or medium quantities.
- Scores 1-3: Individual consumer queries ("Can I buy 1kg"), spam, scams, or non-actionable gibberish.

Return strict JSON.
`;

  const prompt = `
Inquiry target exporter: ${exporterName}
Buyer Name: ${inquiryData.buyer_name}
Buyer Email: ${inquiryData.buyer_email}
Company: ${inquiryData.buyer_company || 'N/A'}
Country: ${inquiryData.buyer_country}
Product Interest: ${inquiryData.product_interest || 'N/A'}
Volume requested: ${inquiryData.volume || 'N/A'}
Message body: "${inquiryData.message}"
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER, description: '1 to 10 quality score' },
            category: {
              type: Type.STRING,
              description: 'importer, roaster, distributor, individual, spam, or other'
            },
            reason: { type: Type.STRING, description: 'Explanation for score' },
            extract: {
              type: Type.OBJECT,
              properties: {
                volume_class: { type: Type.STRING },
                format: { type: Type.STRING },
                destination: { type: Type.STRING },
                timeline: { type: Type.STRING }
              }
            }
          },
          required: ['score', 'category', 'reason', 'extract']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
  } catch (err) {
    console.error('Error running AI qualifyInquiry:', err);
  }

  // Fallback safe evaluation
  const isLargeVolume = inquiryData.volume === '1+ container' || inquiryData.volume === '1+ pallet';
  return {
    score: isLargeVolume ? 8 : 5,
    category: isLargeVolume ? 'importer' : 'roaster',
    reason: 'Rule-based evaluation fallback.',
    extract: {
      volume_class: inquiryData.volume || 'sample',
      format: 'green',
      destination: inquiryData.buyer_country,
      timeline: 'Immediate'
    }
  };
}

/**
 * AI Content Engine - Generates articles or region/combo copy in draft state.
 */
export async function generateContentDraft(
  type: 'article' | 'region_intro' | 'combo_intro',
  topic: string
) {
  const ai = getGeminiClient();

  const systemInstruction = `
You are an expert coffee journalist and B2B coffee trade analyst writing for EthiopianCoffeeExport.com.
Write informative, authoritative, SEO-rich content about Ethiopian coffee origins, processing, direct sourcing, and market insights.
Outputs must be factual, engaging, and in Markdown/MDX format. Never invent fake price indexes or unverified claims.
`;

  const prompt = `Draft content for type "${type}" on topic: "${topic}".`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            category: { type: Type.STRING },
            body_mdx: { type: Type.STRING },
            seo_title: { type: Type.STRING },
            seo_description: { type: Type.STRING },
            read_time_min: { type: Type.INTEGER }
          },
          required: ['title', 'category', 'body_mdx', 'seo_title', 'seo_description', 'read_time_min']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
  } catch (err) {
    console.error('Error generating AI content draft:', err);
  }

  return {
    title: `Insights on ${topic}`,
    category: 'Market Insights',
    body_mdx: `### Overview of ${topic}\n\nEthiopia offers unparalleled diversity in Arabica coffee genetics and terroir. When sourcing ${topic}, buyers should evaluate green defect counts, water activity levels, and direct producer relationships.`,
    seo_title: `${topic} - Ethiopian Coffee Sourcing Guide`,
    seo_description: `Learn about ${topic} in Ethiopian coffee export trade.`,
    read_time_min: 4
  };
}
