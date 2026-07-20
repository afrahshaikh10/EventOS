/**
 * Communication Agent - Generates formal, friendly, emergency, short, and multilingual event announcements.
 */

export function generateAnnouncementFallbackStream(prompt, tones = []) {
  const text = prompt || 'Gate A experiencing high queue times';

  return [
    `📢 Multi-Format Event Announcement Broadcasts\n\n`,
    `Core Operational Message: "${text}"\n\n`,
    `1. Formal Executive Stadium PA Broadcast:\n`,
    `"Ladies and gentlemen, please be advised that Gate A is currently experiencing high entry volume. For faster entry, we kindly ask visitors to proceed to Gate B or Gate C where entry lanes are fully open with minimal waiting times. We appreciate your cooperation."\n\n`,
    `2. Friendly & Welcoming Announcement:\n`,
    `"Hey everyone! Quick tip from EventOS: Gate A has a bit of a queue right now! Head over to Gate B just 2 minutes around the corner for super-fast entry so you don't miss any of the action. Enjoy the event!"\n\n`,
    `3. Urgent Operational Alert:\n`,
    `"ATTENTION ALL ATTENDEES: GATE A ENTRY TEMPORARILY REDIRECTED. ALL TICKETHOLDERS PLEASE REROUTE TO GATE B AND GATE C IMMEDIATELY. FOLLOW STAFF DIRECTIVES."\n\n`,
    `4. Short Mobile Push Notification:\n`,
    `"⚡ EventOS Alert: Gate A bottleneck! Divert to Gate B for fast-track 2-min entry. Enjoy the event! 🎟️"\n\n`,
    `5. Multilingual Translations:\n`,
    `- Spanish: "Atención visitantes: la Puerta A presenta alta afluencia. Por favor diríjanse a la Puerta B para un ingreso más rápido."\n`,
    `- French: "Attention aux visiteurs : la porte A est actuellement encombrée. Veuillez vous diriger vers la porte B pour un accès plus rapide."\n`,
    `- German: "Achtung Besucher: Tor A ist derzeit stark ausgelastet. Bitte nutzen Sie Tor B für einen schnelleren Einlass."\n`,
    `- Hindi: "ध्यान दें: गेट A पर भारी भीड़ है। त्वरित प्रवेश के लिए कृपया गेट B या C का उपयोग करें।"`
  ];
}

export function generateReportFallbackStream(payload) {
  return [
    `📋 EventOS AI Executive Post-Event Summary Report\n\n`,
    `Event Name: Mega International Championship Final\n`,
    `Date: July 19, 2026 | Venue: National Olympic Stadium\n\n`,
    `1. Attendance & Visitor Turnout Summary:\n`,
    `- Total Attendance: 73,820 Attendees (98.4% capacity)\n`,
    `- Peak Entry Processing Window: 17:45 - 18:30 (42,000 processed)\n`,
    `- Accessibility Pass Holders: 1,240 attendees assisted via dedicated express lanes\n\n`,
    `2. Crowd & Security Incident Analytics:\n`,
    `- Average Turnstile Processing Time: 42 seconds / person\n`,
    `- Total Security Incidents Logged: 7 (0 major casualties or threats)\n`,
    `- AI Pre-emptive Congestion Diverts: 14 automated rerouting broadcasts sent, preventing 3 major bottlenecks\n\n`,
    `3. Vendor & Concession Performance:\n`,
    `- Total Concession Revenue: $1,420,500\n`,
    `- Top Selling Items: Plant-Based Wraps & Hydration Stations\n`,
    `- Stockout Incidents: 0 (Avoided via AI inventory restocking warnings)\n\n`,
    `4. Sustainability & Eco Metrics:\n`,
    `- Carbon Footprint Avoided: 8.4 Tons CO2e via transit incentives\n`,
    `- Waste Recycling Efficiency: 88.2%\n\n`,
    `5. AI Operational Recommendations for Future Events:\n`,
    `1. Expand Gate B scanner capacity by +2 lanes during 17:30 peak.\n`,
    `2. Increase shuttle frequency from East Metro Hub by 20%.\n`,
    `3. Install 2 additional water refill points in Section 112.`
  ];
}
