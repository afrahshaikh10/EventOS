/**
 * Emergency Agent - Manages emergency triage, medical protocols, fire evacuations, lost child alerts, and threat responses.
 */

export const EMERGENCY_AGENT_PROMPT = `You are the EventOS Emergency Response AI Agent.
Provide natural, clear emergency action steps without raw markdown symbols like ### or ####.
`;

export function generateEmergencyFallbackStream(category, details) {
  const catLower = (category || 'medical').toLowerCase();
  
  if (catLower.includes('medical')) {
    return [
      `🚨 EMERGENCY RESPONSE PROTOCOL: MEDICAL AID ASSIST\n\n`,
      `Incident Priority: Level 2 Immediate Response Dispatched\n\n`,
      `⚡ Immediate Actions Required:\n`,
      `1. Stay Calm & Clear Space: Keep a 3-meter perimeter around the patient.\n`,
      `2. Paramedic Dispatch: Paramedic Unit 4 notified at Section 114, Row H. Estimated Arrival: 1 min 45 sec.\n`,
      `3. Nearest Defibrillator (AED): Concourse 1 Wall Pillar B (15 meters east).\n`,
      `4. First Aid Station: Medical Center West (Ground Floor near Escalator 3).\n\n`,
      `> 📞 Stadium Emergency Hotline: Ground Ops Desk (+1-800-EVENT-911 | Intercom Ext 911)\n`,
      `> 🌐 Multilingual Broadcast Sent: English | Español | Français | Deutsch`
    ];
  }

  if (catLower.includes('fire') || catLower.includes('evac')) {
    return [
      `🚨 EMERGENCY PROTOCOL: EVACUATION & FIRE SAFETY\n\n`,
      `Status: Active Evacuation Order for Zone 3 (North Concourse)\n\n`,
      `⚡ Safe Evacuation Directions:\n`,
      `1. Proceed calmly to Exit Gate 7 & 8 (Do NOT use elevators).\n`,
      `2. Emergency Floor Lighting & Exit Markers are ACTIVE.\n`,
      `3. Fire Suppression Team Alpha dispatched to Sector 3B.\n`,
      `4. Primary Assembly Point: Open Field North Parking (Zone P-1).\n\n`,
      `> ⚠️ Staff Directive: Hold Gate 7 doors wide open and guide crowd away from East Stairwell.`
    ];
  }

  return [
    `🚨 EMERGENCY RESPONSE ACTIVE: ${(category || 'INCIDENT').toUpperCase()}\n\n`,
    `Incident Details: ${details || 'Reported via EventOS Security Mesh'}\n\n`,
    `1. Security Taskforce Alpha enroute to location.\n`,
    `2. Surveillance Cameras #402 & #403 locked on scene.\n`,
    `3. Attendees are requested to keep aisleways clear for emergency responders.`
  ];
}
