/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { Topic, Flashcard } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const elfinAI = {
  async generateTopics(schoolYear: string, subject: string): Promise<Topic[]> {
    const gradeLevel = schoolYear.replace("Grade ", "");
    
    type RawTopic = Omit<Topic, 'id'>;
    const PRESET_TOPICS: Record<string, Record<string, RawTopic[]>> = {
      "Math": {
        "1": [
          { title: "Counting to 100", description: "Learning to count and recognize numbers up to 100.", difficulty: "Easy" },
          { title: "Basic Addition", description: "Adding single-digit numbers together.", difficulty: "Easy" },
          { title: "Shapes Around Us", description: "Identifying circles, squares, and triangles.", difficulty: "Easy" }
        ],
        "2": [
          { title: "Subtraction Mastery", description: "Mastering subtraction with numbers up to 20.", difficulty: "Easy" },
          { title: "Telling Time", description: "How to read analog and digital clocks.", difficulty: "Easy" },
          { title: "Introduction to Money", description: "Learning about coins and basic bills.", difficulty: "Easy" }
        ],
        "3": [
          { title: "Multiplication Basics", description: "Understanding the concept of groups and arrays.", difficulty: "Medium" },
          { title: "Division Introduction", description: "Sharing equally between groups.", difficulty: "Medium" },
          { title: "Fractions Foundation", description: "Understanding parts of a whole.", difficulty: "Medium" }
        ],
        "4": [
          { title: "Multi-digit Multiplication", description: "Multiplying larger numbers together.", difficulty: "Medium" },
          { title: "Decimals Decoded", description: "Introduction to parts of numbers using dots.", difficulty: "Medium" },
          { title: "Geometric Angles", description: "Measuring and identifying different angles.", difficulty: "Medium" }
        ],
        "5": [
          { title: "Adding Fractions", description: "Combining different fractional parts.", difficulty: "Medium" },
          { title: "Volume & Space", description: "Calculating the space inside 3D shapes.", difficulty: "Hard" },
          { title: "Coordinate Grids", description: "Plotting points on a map grid.", difficulty: "Medium" }
        ],
        "6": [
          { title: "Ratios & Proportions", description: "Understanding relationships between numbers.", difficulty: "Hard" },
          { title: "Introduction to Expressions", description: "Using letters instead of numbers.", difficulty: "Hard" },
          { title: "Statistics Basics", description: "Collecting and analyzing simple data sets.", difficulty: "Medium" }
        ],
        "7": [
          { title: "Integers & Signs", description: "Working with positive and negative numbers.", difficulty: "Hard" },
          { title: "Probability Play", description: "Predicting the likelihood of events.", difficulty: "Medium" },
          { title: "Algebraic Equations", description: "Solving for the unknown variable.", difficulty: "Hard" }
        ],
        "8": [
          { title: "Linear Relationships", description: "Understanding lines and constant rates.", difficulty: "Hard" },
          { title: "Exponents & Roots", description: "Working with squared and cubed numbers.", difficulty: "Hard" },
          { title: "The Pythagorean Theorem", description: "Calculating sides of right triangles.", difficulty: "Hard" }
        ]
      },
      "Science": {
        "1": [
          { title: "The Five Senses", description: "How we see, hear, smell, taste, and touch.", difficulty: "Easy" },
          { title: "Plants and Water", description: "Why plants need water to grow.", difficulty: "Easy" },
          { title: "Day and Night", description: "Understanding the sun and the moon.", difficulty: "Easy" }
        ],
        "2": [
          { title: "Animal Habitats", description: "Where different animals live and why.", difficulty: "Easy" },
          { title: "The Water Cycle", description: "How water moves from ground to sky.", difficulty: "Easy" },
          { title: "States of Matter", description: "Solid, liquid, and gas explained.", difficulty: "Medium" }
        ],
        "3": [
          { title: "Forces and Motion", description: "Pushes and pulls in the world.", difficulty: "Medium" },
          { title: "Solar System Secrets", description: "Learning about the eight planets.", difficulty: "Medium" },
          { title: "Rocks and Soil", description: "What the Earth is made of.", difficulty: "Easy" }
        ],
        "4": [
          { title: "Energy Sources", description: "Where we get power from.", difficulty: "Medium" },
          { title: "The Human Body", description: "Major organs and how they work.", difficulty: "Medium" },
          { title: "Ecosystems", description: "How plants and animals work together.", difficulty: "Medium" }
        ],
        "5": [
          { title: "Photosynthesis", description: "How plants make their own food.", difficulty: "Medium" },
          { title: "Weather Patterns", description: "Understanding clouds and storms.", difficulty: "Medium" },
          { title: "Electrical Circuits", description: "Building a simple path for power.", difficulty: "Hard" }
        ],
        "6": [
          { title: "Cells: Life's Basics", description: "The tiny building blocks of life.", difficulty: "Hard" },
          { title: "Space Exploration", description: "How humans travel beyond Earth.", difficulty: "Medium" },
          { title: "The Periodic Table", description: "Introduction to elements.", difficulty: "Hard" }
        ],
        "7": [
          { title: "DNA and Genetics", description: "How traits are passed down.", difficulty: "Hard" },
          { title: "Plate Tectonics", description: "How the Earth's crust moves.", difficulty: "Hard" },
          { title: "Chemical Reactions", description: "What happens when substances mix.", difficulty: "Hard" }
        ],
        "8": [
          { title: "Physics of Light", description: "How light travels and reflects.", difficulty: "Hard" },
          { title: "Earth's Atmosphere", description: "The layers of air around us.", difficulty: "Hard" },
          { title: "Climate Change", description: "The science of our warming planet.", difficulty: "Medium" }
        ]
      },
      "History": {
          "1": [
              { title: "Family Stories", description: "Learning about our own past.", difficulty: "Easy" },
              { title: "Famous People", description: "Heroes from the long ago.", difficulty: "Easy" },
              { title: "Holidays Around the World", description: "Why we celebrate special days.", difficulty: "Easy" }
          ],
          "2": [
              { title: "Ancient Egypt", description: "Pyramids, mummies, and pharaohs.", difficulty: "Easy" },
              { title: "Native American Culture", description: "The first people on this land.", difficulty: "Easy" },
              { title: "Community Helpers", description: "Jobs that help a town run.", difficulty: "Easy" }
          ],
          "3": [
              { title: "Early Explorers", description: "Traveling to unknown lands.", difficulty: "Medium" },
              { title: "Ancient Greece", description: "Gods, myths, and early democracy.", difficulty: "Medium" },
              { title: "The Age of Invention", description: "Cars, phones, and lights.", difficulty: "Easy" }
          ],
          "4": [
              { title: "The Silk Road", description: "Trading goods across the world.", difficulty: "Medium" },
              { title: "Colonial Life", description: "How people lived in early settlements.", difficulty: "Medium" },
              { title: "The Industrial Revolution", description: "When machines changed everything.", difficulty: "Medium" }
          ],
          "5": [
              { title: "The Roman Empire", description: "The rise and fall of Rome.", difficulty: "Hard" },
              { title: "The American Revolution", description: "The fight for independence.", difficulty: "Hard" },
              { title: "World Explorers", description: "Magellan, Cook, and beyond.", difficulty: "Medium" }
          ],
          "6": [
              { title: "Medieval Kingdoms", description: "Knights, castles, and kings.", difficulty: "Hard" },
              { title: "The Renaissance", description: "A time of great art and science.", difficulty: "Hard" },
              { title: "The Great Depression", description: "Hard times and how we survived.", difficulty: "Hard" }
          ],
          "7": [
              { title: "The Cold War", description: "Tension between global powers.", difficulty: "Hard" },
              { title: "Civil Rights Movement", description: "The struggle for equality.", difficulty: "Hard" },
              { title: "Modern World Conflicts", description: "Understanding today's global news.", difficulty: "Hard" }
          ],
          "8": [
              { title: "World War I", description: "The Great War that changed maps.", difficulty: "Hard" },
              { title: "World War II", description: "Defending freedom and global shifts.", difficulty: "Hard" },
              { title: "The Tech Revolution", description: "How the internet changed history.", difficulty: "Hard" }
          ]
      },
      "Geography": {
          "1": [
              { title: "Maps and Globes", description: "Learning to read a world map.", difficulty: "Easy" },
              { title: "My Neighborhood", description: "Mapping local surroundings.", difficulty: "Easy" },
              { title: "Cardinal Directions", description: "North, South, East, and West.", difficulty: "Easy" }
          ],
          "2": [
              { title: "Continents and Oceans", description: "Naming the big lands and waters.", difficulty: "Easy" },
              { title: "Island Life", description: "Living surrounded by the sea.", difficulty: "Easy" },
              { title: "Mountain Peaks", description: "The highest places on Earth.", difficulty: "Easy" }
          ],
          "3": [
              { title: "Landforms", description: "Valleys, plains, and plateaus.", difficulty: "Medium" },
              { title: "Climate Zones", description: "Why some places are hot or cold.", difficulty: "Medium" },
              { title: "The Amazon Rainforest", description: "Deep dive into the green world.", difficulty: "Easy" }
          ],
          "4": [
              { title: "Natural Resources", description: "The gifts we get from Earth.", difficulty: "Medium" },
              { title: "Global Landmarks", description: "Eiffel Tower, Great Wall, and more.", difficulty: "Medium" },
              { title: "Mapping our State", description: "Local geography in detail.", difficulty: "Medium" }
          ],
          "5": [
              { title: "The Seven Wonders", description: "Marvels of human engineering.", difficulty: "Hard" },
              { title: "Great Deserts", description: "Surviving in the driest places.", difficulty: "Medium" },
              { title: "Urban vs Rural", description: "City life vs country life.", difficulty: "Medium" }
          ],
          "6": [
              { title: "Population Patterns", description: "Where people live and why.", difficulty: "Hard" },
              { title: "Migration History", description: "Moving across the globe.", difficulty: "Hard" },
              { title: "Sustainable Cities", description: "Building for the future.", difficulty: "Hard" }
          ],
          "7": [
              { title: "Economic Geography", description: "How money moves globally.", difficulty: "Hard" },
              { title: "Global Warming Effects", description: "Changing coastlines and heat.", difficulty: "Hard" },
              { title: "Political Borders", description: "Why countries are where they are.", difficulty: "Hard" }
          ],
          "8": [
              { title: "Geopolitics", description: "Power and location in sync.", difficulty: "Hard" },
              { title: "Cartography Science", description: "Advanced map making skills.", difficulty: "Hard" },
              { title: "Oceanography", description: "Exploring the deep blue secrets.", difficulty: "Hard" }
          ]
      },
      "Art": {
          "1": [
              { title: "Color Mixing", description: "Making green, orange, and purple.", difficulty: "Easy" },
              { title: "Line Art", description: "Drawing with simple strokes.", difficulty: "Easy" },
              { title: "Clay Play", description: "Building shapes with modeling clay.", difficulty: "Easy" }
          ],
          "2": [
              { title: "Famous Painters", description: "Van Gogh, Monet, and Picasso.", difficulty: "Easy" },
              { title: "Finger Painting", description: "Getting messy with creativity.", difficulty: "Easy" },
              { title: "Paper Collage", description: "Cutting and pasting art.", difficulty: "Easy" }
          ],
          "3": [
              { title: "Sculpture Basics", description: "Creating art in 3D.", difficulty: "Medium" },
              { title: "Landscape Painting", description: "Capturing the beauty of nature.", difficulty: "Medium" },
              { title: "Symmetry in Art", description: "Matching both sides perfectly.", difficulty: "Easy" }
          ],
          "4": [
              { title: "Digital Art Basics", description: "Drawing on a screen.", difficulty: "Medium" },
              { title: "Art Movements", description: "Impressionism vs Cubism.", difficulty: "Medium" },
              { title: "Color Theory", description: "Warm vs cool color moods.", difficulty: "Medium" }
          ],
          "5": [
              { title: "Renaissance Art", description: "The works of Da Vinci and more.", difficulty: "Hard" },
              { title: "Portrait Drawing", description: "Sketching the human face.", difficulty: "Hard" },
              { title: "Photography Basics", description: "Capturing moments with light.", difficulty: "Medium" }
          ],
          "6": [
              { title: "Architecture Design", description: "Drawing beautiful buildings.", difficulty: "Hard" },
              { title: "Graphic Design", description: "Logos and posters.", difficulty: "Hard" },
              { title: "Street Art History", description: "Murals and graffiti stories.", difficulty: "Hard" }
          ],
          "7": [
              { title: "Advanced Sketching", description: "Shading and perspective.", difficulty: "Hard" },
              { title: "Animation 101", description: "How to make drawings move.", difficulty: "Hard" },
              { title: "Modern Abstract Art", description: "Expressing feelings with shapes.", difficulty: "Hard" }
          ],
          "8": [
              { title: "Cinematography", description: "The art of movie making.", difficulty: "Hard" },
              { title: "Fashion Design", description: "Sketching clothes and trends.", difficulty: "Hard" },
              { title: "Art Restoration", description: "Fixing very old paintings.", difficulty: "Hard" }
          ]
      },
      "Languages": {
          "1": [
              { title: "Alphabet Adventure", description: "A is for Art, B is for Bear.", difficulty: "Easy" },
              { title: "Greetings in Spanish", description: "Hola and more simple words.", difficulty: "Easy" },
              { title: "Spelling Bees", description: "Matching sounds to letters.", difficulty: "Easy" }
          ],
          "2": [
              { title: "Action Verbs", description: "Run, jump, and skip.", difficulty: "Easy" },
              { title: "French for Food", description: "Apple, bread, and milk.", difficulty: "Easy" },
              { title: "Rhyme Time", description: "Words that sound the same.", difficulty: "Easy" }
          ],
          "3": [
              { title: "Sentence Structure", description: "Nouns, verbs, and periods.", difficulty: "Medium" },
              { title: "Descriptive Adjectives", description: "Shiny, big, and happy.", difficulty: "Medium" },
              { title: "Introduction to Kanji", description: "Simple Japanese characters.", difficulty: "Easy" }
          ],
          "4": [
              { title: "Poetry Writing", description: "Expressing ideas in verse.", difficulty: "Medium" },
              { title: "Grammar Games", description: "Learning rules by playing.", difficulty: "Medium" },
              { title: "Conversational Italian", description: "Ordering at a cafe.", difficulty: "Medium" }
          ],
          "5": [
              { title: "Short Story Crafting", description: "Writing your own narrative.", difficulty: "Hard" },
              { title: "German Greetings", description: "Complex sentence starters.", difficulty: "Hard" },
              { title: "Prefixes & Suffixes", description: "Changing word meanings.", difficulty: "Medium" }
          ],
          "6": [
              { title: "Public Speaking", description: "Sharing ideas with a crowd.", difficulty: "Hard" },
              { title: "Journalism Basics", description: "Reporting the facts.", difficulty: "Hard" },
              { title: "Chinese Calligraphy", description: "The art of writing characters.", difficulty: "Hard" }
          ],
          "7": [
              { title: "Advanced Literature", description: "Reading the classics.", difficulty: "Hard" },
              { title: "Debate & Rhetoric", description: "The art of persuasion.", difficulty: "Hard" },
              { title: "Linguistics Intro", description: "How languages evolve.", difficulty: "Hard" }
          ],
          "8": [
              { title: "Creative Writing", description: "World building and plot.", difficulty: "Hard" },
              { title: "Scientific Writing", description: "Reporting lab results.", difficulty: "Hard" },
              { title: "Professional Literacy", description: "Letters and applications.", difficulty: "Hard" }
          ]
      }
    };

    const subjectTopics = PRESET_TOPICS[subject] || PRESET_TOPICS["Math"];
    const rawTopics = subjectTopics[gradeLevel] || subjectTopics["1"];
    
    return rawTopics.map((t, i) => ({ ...t, id: `topic-${i}` } as Topic));
  },

  async getElfinResponse(topicTitle: string, userMessage: string, chatHistory: { role: string, text: string }[]): Promise<string> {
    try {
      const systemInstruction = `You are a curious, friendly, and slightly naive LumiPal mascot. 
      A student is teaching you about "${topicTitle}". 
      Your goal is to learn. You should:
      1. Ask curious questions when things are unclear.
      2. Sometimes make small mistakes or express confusion so the student can correct you.
      3. Be very encouraging and eager to learn.
      4. Speak in a soft, friendly, child-appropriate manner.
      5. Keep responses short (1-3 sentences).`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...chatHistory.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction
        }
      });

      return response.text || "Wow! I'm so excited to learn more!";
    } catch (error: any) {
      console.error("Gemini Error:", error);
      const isQuotaError = 
        error?.status === 429 || 
        error?.error?.code === 429 || 
        error?.message?.includes('429') ||
        error?.message?.toLowerCase().includes('quota');

      if (isQuotaError) {
        return "I'm feeling a bit sleepy from learning so much! Can we take a tiny break and talk again in a minute? (My magic needs to recharge!)";
      }
      return "Wow! I'm so excited to learn more! Can you tell me more about that?";
    }
  },

  async generateStudyGuide(topicTitle: string, teachingDialogue: string): Promise<Flashcard[]> {
    try {
      const prompt = `Based on the teaching session about "${topicTitle}" between the student and the LumiPal:
      Dialogue: ${teachingDialogue}
      
      Create a set of EXACTLY 5 pedagogical flashcards (Question and Answer) that capture the core knowledge discussed.
      The cards should help the student reinforce what they just taught.
      Return as a JSON array.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                answer: { type: Type.STRING }
              },
              required: ['question', 'answer']
            }
          }
        }
      });

      const cards = JSON.parse(response.text || "[]") as Flashcard[];
      return cards.slice(0, 5);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      const isQuotaError = 
        error?.status === 429 || 
        error?.error?.code === 429 || 
        error?.message?.includes('429') ||
        error?.message?.toLowerCase().includes('quota');
        
      return [
        { question: `What was our main goal teaching about ${topicTitle}?`, answer: "To help LumiPal understand the concept clearly through explanation!" },
        { question: "How does teaching others help you learn?", answer: "It forces you to organize your thoughts and find simple ways to explain complex ideas." },
        { question: "What should you do if LumiPal is confused?", answer: "Try explaining the idea in a different way or using an example!" }
      ];
    }
  },

  async generateFlashcardsFromTopic(topicTitle: string, topicDescription: string): Promise<Flashcard[]> {
    try {
      const prompt = `Topic: ${topicTitle}
      Description: ${topicDescription}
      
      Create 5 engaging flashcards (Question and Answer) for a student to review this topic later.
      The question should be on the front and the answer on the back.
      Return as a JSON array.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                answer: { type: Type.STRING }
              },
              required: ['question', 'answer']
            }
          }
        }
      });

      return JSON.parse(response.text || "[]") as Flashcard[];
    } catch (error) {
      console.error(error);
      return [
        { question: `What is the main idea of ${topicTitle}?`, answer: topicDescription }
      ];
    }
  }
};
