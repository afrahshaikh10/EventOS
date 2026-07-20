/**
 * Crowd Intelligence Agent - Analyzes telemetry, queue lengths, gate traffic, and navigation routes.
 */

export const CROWD_AGENT_PROMPT = `You are the EventOS Crowd & Operations Agent.
Provide natural, clear operational route explanations without raw markdown symbols like ### or ####.
`;

export function generateCrowdFallbackStream(type, payload) {
  if (type === 'navigation') {
    const { origin, destination, accessibleOnly } = payload;
    return [
      `🗺️ Optimal AI Route & Pathfinding Directions\n\n`,
      `From: ${origin || 'Current Location (Plaza)'} ➡️ To: ${destination || 'Section 104'}\n\n`,
      `🟢 Recommended Route (Fastest & Safest)\n`,
      `- Pathway: Take Concourse B Elevated Ramp ➡️ Concourse 2 West\n`,
      `- Distance: 240 meters (~3.5 minute walk)\n`,
      `- Crowd Congestion Level: Low (32% density)\n`,
      `- Accessibility Status: ${accessibleOnly ? '100% Ramp & Elevator Enabled' : 'Stairs and Ramps available'}\n\n`,
      `🔴 Bottleneck Route to Avoid\n`,
      `- Main Tunnel A: Experiencing high congestion due to merchandise line (Wait time: +12 mins).\n\n`,
      `📌 Emergency Exit Guidance\n`,
      `- Nearest Emergency Assembly Point: South Lawn Plaza (Gate E4)`
    ];
  }

  return [
    `📊 Live Crowd Density & Predictive Analysis\n\n`,
    `- Current Stadium Occupancy: 68,450 / 75,000 (91.2% capacity)\n`,
    `- Peak Congestion Window: T-Minus 20 minutes before kickoff (18:40)\n`,
    `- Gate Status: Gate A (88% load - RED) | Gate B (42% load - GREEN) | Gate C (55% load - YELLOW)\n`,
    `- Operational Action: Redirect incoming transit shuttles from South Plaza to West Hub Gate B.`
  ];
}
