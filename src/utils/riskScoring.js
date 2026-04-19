// RTO Fixer — Risk Scoring Engine
// Rule-based risk model for COD / RTO prediction in Indian D2C context.

const TIER_1 = [
  'mumbai', 'delhi', 'new delhi', 'bangalore', 'bengaluru',
];

const TIER_2 = [
  'pune', 'jaipur', 'lucknow', 'ahmedabad', 'surat', 'hyderabad',
  'kolkata', 'chennai', 'chandigarh', 'indore', 'bhopal', 'nagpur',
  'kochi', 'coimbatore', 'visakhapatnam', 'vadodara', 'patna',
];

// A small sample list of historically risky pincodes (illustrative).
const RISKY_PINCODES = new Set([
  '110001', '110002', '226001', '302001',
  '800001', '800002', '208001', '244001',
  '400001', '700001', '500001', '560001',
  '751001', '395001', '380001', '440001',
]);

export function classifyTier(city = '') {
  const c = city.trim().toLowerCase();
  if (!c) return 'unknown';
  if (TIER_1.includes(c)) return 'tier1';
  if (TIER_2.includes(c)) return 'tier2';
  return 'tier3';
}

function isInvalidPhone(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 10) return true;
  if (digits.length === 10 && /^[01]/.test(digits)) return true; // Indian mobile starts 6-9
  if (/^(\d)\1+$/.test(digits)) return true;                     // all same digits
  return false;
}

/**
 * scoreOrder
 * @param {Object} order
 * @returns {Object} score breakdown + risk level
 */
export function scoreOrder(order) {
  const breakdown = [];
  let score = 0;

  // ---- Customer Intent ----
  if (String(order.paymentType || '').toLowerCase() === 'cod') {
    score += 35;
    breakdown.push({ label: 'COD payment selected', points: 35, category: 'intent' });
  }

  if (String(order.customerType || '').toLowerCase() === 'new') {
    score += 20;
    breakdown.push({ label: 'New customer (no order history)', points: 20, category: 'intent' });
  }

  if (isInvalidPhone(order.phone)) {
    score += 15;
    breakdown.push({ label: 'Invalid or suspicious phone number', points: 15, category: 'intent' });
  }

  // ---- Order Signals ----
  const orderValue = Number(order.orderValue) || 0;
  if (orderValue > 3000) {
    score += 10;
    breakdown.push({ label: 'High order value (₹3,000+)', points: 10, category: 'order' });
  }

  // ---- Location Risk ----
  const tier = classifyTier(order.city);
  if (tier === 'tier1') {
    score += 5;
    breakdown.push({ label: 'Tier 1 metro delivery', points: 5, category: 'location' });
  } else if (tier === 'tier2') {
    score += 15;
    breakdown.push({ label: 'Tier 2 city delivery', points: 15, category: 'location' });
  } else if (tier === 'tier3') {
    score += 25;
    breakdown.push({ label: 'Tier 3 / smaller town delivery', points: 25, category: 'location' });
  }

  // ---- Pincode Risk ----
  const pin = String(order.pincode || '').trim();
  if (pin && RISKY_PINCODES.has(pin)) {
    score += 20;
    breakdown.push({ label: 'Pincode flagged as historically risky', points: 20, category: 'location' });
  }

  // Cap at 100
  const finalScore = Math.min(score, 100);

  const level = finalScore >= 70 ? 'High'
              : finalScore >= 40 ? 'Medium'
              : 'Low';

  const confidence = breakdown.length >= 4 ? 'High Confidence'
                    : breakdown.length >= 2 ? 'Medium Confidence'
                    : 'Low Confidence';

  return {
    score: finalScore,
    level,
    confidence,
    tier,
    breakdown,
    actions: suggestActions(level, order),
  };
}

function suggestActions(level, order) {
  const isCOD = String(order.paymentType || '').toLowerCase() === 'cod';
  if (level === 'High') {
    return [
      { title: 'Call before shipping', detail: 'Verify intent on phone before dispatch.', priority: 'critical' },
      { title: 'Convert to prepaid', detail: 'Offer 5–10% discount for upfront payment.', priority: 'high' },
      { title: 'Block or hold COD', detail: 'Hold for 24h manual review.', priority: 'high' },
    ];
  }
  if (level === 'Medium') {
    return [
      { title: 'Send WhatsApp confirmation', detail: 'Auto-confirm via WhatsApp before pickup.', priority: 'high' },
      isCOD
        ? { title: 'Offer partial COD', detail: 'Collect 30% advance to filter intent.', priority: 'medium' }
        : { title: 'Standard fulfillment', detail: 'Prepaid order — proceed normally.', priority: 'low' },
      { title: 'Add to verification queue', detail: 'OTP confirm before AWB generation.', priority: 'medium' },
    ];
  }
  return [
    { title: 'Safe to ship', detail: 'Low risk — proceed with standard fulfillment.', priority: 'low' },
    { title: 'Fast-track if SLA matters', detail: 'Eligible for same-day pickup.', priority: 'low' },
  ];
}

export const RISK_LEVELS = {
  Low: { color: '#16A34A', bg: '#DCFCE7' },
  Medium: { color: '#D97706', bg: '#FEF3C7' },
  High: { color: '#DC2626', bg: '#FEE2E2' },
};
