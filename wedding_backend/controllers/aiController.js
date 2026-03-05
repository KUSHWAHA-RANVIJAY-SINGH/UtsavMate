const Groq = require('groq-sdk');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// @desc    Generate a business biography using Groq AI
// @route   POST /api/ai/generate-bio
// @access  Private
const generateBio = async (req, res) => {
         try {
                  const { displayName, category, serviceCategory, location } = req.body;
                  const catToUse = category || serviceCategory;

                  if (!displayName || !catToUse || !location) {
                           return res.status(400).json({ message: 'Missing required fields: displayName, category/serviceCategory, location' });
                  }

                  const chatCompletion = await groq.chat.completions.create({
                           messages: [
                                    {
                                             role: "system",
                                             content: "You are an expert local business copywriter in India. You write short, catchy, and professional business descriptions."
                                    },
                                    {
                                             role: "user",
                                             content: `Write a 2-line business bio in a mix of Hindi and simple English (Hinglish) for a vendor named ${displayName}. Their service category is ${catToUse} and they are located in ${location}. Keep it casual, energetic, and highly trusted. Do not use hashtags, emojis, or overly complex words. Just plain text.`
                                    }
                           ],
                           model: "llama-3.3-70b-versatile",
                           temperature: 0.7,
                           max_tokens: 150,
                           top_p: 1,
                  });

                  const bio = chatCompletion.choices[0]?.message?.content || "";

                  // Clean up extra whitespace/newlines
                  const cleanBio = bio.trim().replace(/"/g, '');

                  res.status(200).json({ success: true, bio: cleanBio });

         } catch (error) {
                  console.error("AI Generation error:", error);
                  res.status(500).json({ success: false, message: 'Server error generating bio', error: error.message });
         }
};

module.exports = {
         generateBio,
};
