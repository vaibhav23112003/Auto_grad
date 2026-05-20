const Groq = require('groq-sdk');

async function generateSummary(questionText, answerText, studentSolutionText) {
   // Validate environment variables
   if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not defined in environment variables');
  }
  try {
     // Initialize the Groq client
     const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const prompt = `
      Analyze the student's assignment submission:
      
      Assignment Question:
      ${questionText}
      
      Model Answer:
      ${answerText}
      
      Student's Solution:
      ${studentSolutionText}
      
      Provide a detailed analysis with:
      1. Summary of the student's approach
      2. Key strengths
      3. Areas for improvement
      4. Suggested score (0-100)


      Also Provide someresources like youtube videos, articles, etc. to help the student improve.
      Also provide a set of questions to help the student understand the topic better.
      also provide the learning path that helps thestudentin chart format text. 
    `;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile', // Using Llama 3 70B via Groq
    });

    return chatCompletion.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('Detailed Groq Error:', error);
      // Specific error handling
      if (error.message && error.message.includes('API key')) {
        throw new Error('Invalid Groq API key. Please check your credentials in the environment variables.');
      }
  
    throw new Error(`Failed to generate summary: ${error.message}`);
  }
}

module.exports = { generateSummary };