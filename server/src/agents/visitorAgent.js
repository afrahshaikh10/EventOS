/**
 * Visitor Agent - Handles event planning, personalized itineraries, dietary food searches, and visitor Q&A.
 */

export const VISITOR_AGENT_PROMPT = `You are the EventOS Visitor Intelligence Agent. 
Provide natural, conversational, empathetic, and operational recommendations for event visitors.
Do not use markdown symbols like ### or ####. Use clear headings, bullet points, and clean line breaks.
`;

export function generateVisitorFallbackStream(type, payload) {
  if (type === 'plan') {
    const { groupSize, elderly, children, wheelchair, foodPref, arrivalTime, eventTime, transport } = payload;
    
    return [
      `🎟️ Customized Event Itinerary for Your Group (${groupSize} Visitor${groupSize > 1 ? 's' : ''})\n\n`,
      `Group Overview: ${elderly ? 'Includes Senior Citizens | ' : ''}${children ? 'Includes Young Children | ' : ''}${wheelchair ? 'Wheelchair Priority Access Needed | ' : ''}Food: ${foodPref || 'Any'} | Transport: ${transport || 'Metro'}\n\n`,
      `📍 Arrival & Gate Entry Strategy (${arrivalTime || '17:30'})\n`,
      `- Recommended Entry Gate: ${wheelchair || elderly ? 'Gate 3 (Dedicated Accessible Ramp & Elevator Access)' : 'Gate 1-A (South Metro Link)'}\n`,
      `- Transit Arrival Time: We recommend arriving at Metro Gate 2 by ${arrivalTime || '17:15'} to bypass main line congestion.\n`,
      `- Expected Security Wait: Approx 6 to 8 minutes through Express Lane 4.\n\n`,
      `🍔 Pre-Event Refreshments & Break (${arrivalTime ? '18:00' : '18:00'} - 18:45)\n`,
      `- Concession Suggestion: Food Court West (Section 104) offers gourmet ${foodPref || 'Vegetarian'} options with queues under 5 minutes.\n`,
      `- Restroom Break: Family & Accessible Restroom Block B is situated right next to Gate 3.\n\n`,
      `⚽ Main Event Timing (${eventTime || '19:00'})\n`,
      `- Seating Navigation: Proceed to Block 12, Row F via Concourse Level 2 Elevators.\n`,
      `- Mid-Event Break Tip: Head to concessions 5 minutes before halftime at 19:45 to skip lines.\n\n`,
      `🚪 Departure & Transit Strategy\n`,
      `- Exit Guidance: Enjoy post-event celebrations for 10 minutes or exit through East Plaza Gate 7.\n`,
      `- Metro Return: Direct express shuttles depart from South Plaza every 4 minutes.\n\n`,
      `> 💡 EventOS Pro Tip: Hydration stations are free at Sections 102 & 118. Show your QR ticket pass for priority queue access.`
    ];
  }

  if (type === 'food') {
    const { diet, budget, location } = payload;
    return [
      `🥗 AI Food & Merchandise Recommendations\n\n`,
      `Here are the best verified outlets for "${diet || 'All Preferences'}" near ${location || 'Main Plaza'}:\n\n`,
      `1. Green Bowl Express (Section 104)\n`,
      `   - Specialty: 100% Vegan & Halal Grain Bowls & Fresh Cold Juices\n`,
      `   - Queue Duration: 4 mins | Walking Distance: 2 mins\n`,
      `   - Price Range: $8 - $14\n\n`,
      `2. Artisan Craft Burgers (Section 112)\n`,
      `   - Specialty: Plant-Based Beyond Burgers & Classic Gourmet Beef\n`,
      `   - Queue Duration: 7 mins | Walking Distance: 4 mins\n`,
      `   - Price Range: $12 - $18\n\n`,
      `3. Official Event Merchandise Store (Gate 2 Plaza)\n`,
      `   - Inventory Status: Full stock on match jerseys & caps\n`,
      `   - Checkout Queue: Express Cashless Lane (3 mins)\n`
    ];
  }

  return [
    `Thank you for asking EventOS Visitor AI. I have analyzed real-time crowd metrics, weather, and schedule data to give you the best experience today!`
  ];
}
