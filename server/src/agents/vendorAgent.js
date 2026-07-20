/**
 * Vendor Agent - Food & beverage demand prediction, inventory shortage alerts, and peak-hour staffing.
 */

export function generateVendorFallbackStream(payload) {
  return [
    `📈 Concession Sales & Demand Intelligence\n\n`,
    `Target Outlet: ${payload.vendorName || 'All Concession Outlets'}\n\n`,
    `🔮 Sales Forecast (Next 2 Hours):\n`,
    `- Cold Beverages: +140% surge projected at Halftime (19:45 - 20:05)\n`,
    `- Warm Snacks: +65% sustained sales volume\n`,
    `- Official Apparel: Peak traffic expected post-match (21:30 - 22:15)\n\n`,
    `⚠️ Inventory & Stock Alert:\n`,
    `- Mineral Water Bottled Stock: Warning - Only 180 units left at Stall 4 (Restock needed in 15 mins)\n`,
    `- Vegan Wraps: Low stock alert at Stall 9\n\n`,
    `💡 Operational Recommendations:\n`,
    `1. Pre-pour popular beverages 10 minutes prior to halftime.\n`,
    `2. Open Cashless Express POS Terminals 3 & 4.\n`,
    `3. Shift 2 team members from merch counter to drink dispensation.`
  ];
}
