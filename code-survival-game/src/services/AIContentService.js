// src/services/AIContentService.js
import { StorageService } from './StorageService';

export const AIContentService = {
  // Simulates a text similarity check (Jaccard Index approximation)
  validateUniqueness: (newText, historyArray) => {
    if (!historyArray || historyArray.length === 0) return true;
    const newWords = new Set(newText.toLowerCase().split(/\s+/));
    
    for (const past of historyArray) {
      const pastWords = new Set(past.toLowerCase().split(/\s+/));
      const intersection = new Set([...newWords].filter(x => pastWords.has(x)));
      const union = new Set([...newWords, ...pastWords]);
      const similarity = intersection.size / union.size;
      
      if (similarity > 0.70) return false; // Reject if > 70% similar
    }
    return true;
  },

  // Simulates an LLM Call. In production, connect this to OpenAI/Anthropic API.
  generateNextContent: async (currentLevelNum, topic = "Advanced Java") => {
    console.log(`[AI Engine] Generating Content for Level ${currentLevelNum}...`);
    
    // Simulate network delay for UI animations
    await new Promise(resolve => setTimeout(resolve, 2500)); 

    const usedConcepts = StorageService.load('usedConcepts');
    const history = StorageService.load('generatedLevels');

    // MOCK AI RESPONSE PARSING
    const newLevel = {
      id: `ai_level_${currentLevelNum}`,
      isAI: true,
      title: `Level ${currentLevelNum}: The ${topic} Anomaly`,
      language: "Java",
      story: `The shadows deepen. Joe looks at his map. "We need to understand ${topic} to bypass this security gate," he whispers.`,
      codeHint: `// Implement a basic ${topic} structure`,
      suffix: "",
      expectedAnswer: "AI_PLACEHOLDER_ANSWER", // Normally parsed from LLM
      successMessage: "System bypassed. You salvaged more bread! 🍞",
      foodReward: 15,
      difficulty: currentLevelNum > 10 ? "Hard" : "Medium",
      theory: {
        title: `Joe's Encrypted Notes: ${topic}`,
        intro: `To survive the outer rim, you must master ${topic}.`,
        points: [
          "Concept 1: Definition and core mechanics.",
          "Concept 2: Real world application in the wasteland.",
          "Concept 3: Syntax execution."
        ],
        quiz: {
          question: `What is the primary use of ${topic}?`,
          options: ["Storing Data", "Making Coffee", "Deleting Files"],
          correctIndex: 0,
          reward: 5
        }
      }
    };

    // Duplicate Prevention Check
    const isUnique = AIContentService.validateUniqueness(newLevel.theory.intro, history.map(h => h.theory.intro));
    if (!isUnique) {
      console.warn("Similarity > 70%. Regenerating...");
      return AIContentService.generateNextContent(currentLevelNum, "Alternate " + topic); // Recursive retry
    }

    // Save state
    usedConcepts[topic] = (usedConcepts[topic] || 0) + 1;
    StorageService.save('usedConcepts', usedConcepts);
    
    history.push(newLevel);
    StorageService.save('generatedLevels', history);

    return newLevel;
  }
};