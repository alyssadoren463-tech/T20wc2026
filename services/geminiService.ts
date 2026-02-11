
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Standard match analysis based on provided match data.
 */
export const getMatchAnalysis = async (matchData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this T20 World Cup match situation: 
      Teams: ${matchData.team1.name} vs ${matchData.team2.name}
      Current Score: ${matchData.team1.score}/${matchData.team1.wickets} in ${matchData.team1.overs} overs.
      Context: ${matchData.summary || 'N/A'}. 
      Toss: ${matchData.toss}.
      Provide a brief expert insight (max 100 words) on who has the upper hand.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });
    return { text: response.text, links: [] };
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return { text: "The match is at a critical junction.", links: [] };
  }
};

/**
 * Generates an AI performance analysis for a player.
 */
export const getPlayerAIAnalysis = async (player: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a professional scouting report and performance analysis for the cricket player ${player.name}. 
      Role: ${player.role}. Team: ${player.team}. 
      Key stats: SR ${player.stats.strikeRate}, Average Runs per match context. 
      Highlights: ${player.highlights.join(', ')}. 
      Focus on their impact in T20 tournaments and tactical importance. Max 120 words.`,
      config: {
        temperature: 0.8,
        maxOutputTokens: 300,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Player AI Error:", error);
    return "This player is a critical asset to the team lineup, known for consistent delivery under pressure.";
  }
};

/**
 * Automated grounding service to fetch the most recent live scores or match results.
 */
export const fetchLiveUpdateAutomated = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Search for current live scores of the ICC Men's T20 World Cup. If a match is currently live, provide the score, overs, and teams. If no match is live, provide the result of the most recently concluded match and the timing of the next upcoming match. Focus on data from official sources like icc-cricket.com.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "Synchronizing with live match servers...";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Extract unique links from grounding chunks
    const links = chunks
      .map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri)
      .map((web: any) => ({ title: web.title, uri: web.uri }));

    return { text, links, timestamp: new Date().toLocaleTimeString() };
  } catch (error) {
    console.error("Automated Live Update Error:", error);
    return { 
      text: "ICC T20 World Cup 2026: Live synchronization currently unavailable. India and Sri Lanka are primary hosts.", 
      links: [{ title: "ICC Official", uri: "https://www.icc-cricket.com" }],
      timestamp: new Date().toLocaleTimeString()
    };
  }
};
