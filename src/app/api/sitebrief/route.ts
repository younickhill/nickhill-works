import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const briefSchema = {
  type: "object",
  properties: {
    positioning: {
      type: "string",
      description: "2-sentence strategic brand positioning statement.",
    },
    valueProp: {
      type: "string",
      description: "Crisp one-sentence value proposition.",
    },
    sitemap: {
      type: "array",
      items: {
        type: "object",
        properties: {
          page: { type: "string", description: "Page name and route, e.g. Home (/)" },
          purpose: { type: "string", description: "Specific commercial purpose of this page." },
        },
        required: ["page", "purpose"],
      },
    },
    homepageSections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          section: { type: "string", description: "Indexed section name, e.g. 01 / Hero" },
          headline: { type: "string", description: "Draft editorial headline for this section." },
          notes: { type: "string", description: "Actionable UX, copy, and CTA direction." },
        },
        required: ["section", "headline", "notes"],
      },
    },
    visualDirection: {
      type: "object",
      properties: {
        palette: { type: "string", description: "Color palette rationale tailored to the brand." },
        typography: { type: "string", description: "Font pairing and typographic hierarchy guidance." },
        layout: { type: "string", description: "Grid, spacing, and visual rhythm direction." },
      },
      required: ["palette", "typography", "layout"],
    },
  },
  required: [
    "positioning",
    "valueProp",
    "sitemap",
    "homepageSections",
    "visualDirection",
  ],
};

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    const { businessName, offering, audience, goal, vibe } = await request.json();

    if (!businessName || !offering || !audience) {
      return NextResponse.json(
        { error: "Please fill in Business Name, Offering, and Target Audience." },
        { status: 400 }
      );
    }

    const prompt = `You are a lead creative director and senior web strategist at NICKHILL WORKS, a premium technology venture studio.
Create an agency-grade, concrete website brief tailored to this exact business. Avoid generic marketing fluff.

Business Name: ${businessName}
What they build or offer: ${offering}
Target Audience: ${audience}
Primary Website Goal: ${goal}
Visual Direction: ${vibe}

Provide:
- Sharp brand positioning and value proposition
- 4 to 5 recommended sitemap pages with specific routes
- 4 to 5 homepage sections with strong draft headlines and concrete UX/copy notes
- Tailored visual direction (palette, typography, layout) matching the "${vibe}" aesthetic.`;

    const response = await ai.models.generateContent({
      model: "gemini-helium",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: briefSchema,
      },
    });

    if (!response.text) {
      throw new Error("Empty response received from Gemini.");
    }

    const brief = JSON.parse(response.text);
    return NextResponse.json(brief);
  } catch (error) {
    console.error("SiteBrief API error:", error);
    return NextResponse.json(
      { error: "Failed to generate brief. Please try again." },
      { status: 500 }
    );
  }
}
