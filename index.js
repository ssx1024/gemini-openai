const GEMINI_API_KEY = "AIzaSyALFSGA4HecNCGdxmZzeYO80gjl7PwyiFY"; 

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const payload = await request.json();
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${payload.model}:generateContent?key=${GEMINI_API_KEY}`;
    
    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: payload.prompt }] }] })
    });
    return response;
  }
};
