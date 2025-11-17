const skincareDatabase: Record<string, Record<string, { routine: string; products: string[] }>> = {
  "Normal-Acne": {
    routine: `MORNING ROUTINE (5-7 minutes):
1. Gentle Cleanser - Use a mild gel or foam cleanser to remove overnight oil
2. Salicylic Acid Toner (2%) - Apply with a cotton pad to remove dead skin and prevent breakouts
3. Niacinamide Serum - Helps minimize pores and reduce sebum production
4. Lightweight Moisturizer SPF 30 - Hydrate without clogging pores

EVENING ROUTINE (7-10 minutes):
1. Makeup Remover or Oil Cleanser - If wearing makeup, remove gently first
2. Gentle Cleanser - Double cleanse to ensure all impurities are removed
3. Salicylic Acid Treatment - Focus on acne-prone areas (T-zone, chin)
4. Spot Treatment - Apply benzoyl peroxide (2.5-5%) to active breakouts
5. Lightweight Night Moisturizer - Essential to maintain skin barrier

NATURAL METHODS:
- Stay hydrated (8+ glasses of water daily)
- Get 7-8 hours of quality sleep
- Manage stress through meditation or exercise
- Avoid touching your face throughout the day
- Change pillowcase every 2-3 days
- Limit sugary and processed foods

TIMELINE:
- Weeks 1-2: Initial adjustment, possible mild purging
- Weeks 3-6: Visible reduction in active breakouts
- Weeks 8-12: Significant improvement, clearer complexion
- Months 4+: Maintenance and prevention

EXPECTATIONS:
Be consistent and patient. Skincare requires commitment. Results typically appear after 6-8 weeks of consistent use. Do not expect overnight results as skin cell turnover takes 28 days.`,
    products: [
      "Salicylic Acid Cleanser (2%) - Removes excess oil and dead skin",
      "Niacinamide Serum - Minimizes pores and reduces breakouts",
      "Lightweight Moisturizer SPF 30 - Hydrates without clogging",
      "Spot Treatment with Benzoyl Peroxide - Targets active acne",
    ],
  },
  "Normal-Aging": {
    routine: `MORNING ROUTINE (5-7 minutes):
1. Gentle Cleanser - Warm water with a mild cream or gel cleanser
2. Vitamin C Serum (15-20%) - Brightens skin, reduces age spots, protects from environmental damage
3. Hyaluronic Acid Moisturizer - Deep hydration plumps fine lines
4. Broad-spectrum SPF 50 - Critical for preventing further sun damage and aging

EVENING ROUTINE (10-12 minutes):
1. Oil-based Cleanser - Gently removes makeup and excess sebum
2. Water-based Cleanser - Ensures thorough cleansing
3. Retinol Serum (0.25-0.3%) - Start low, gradually increase. Boosts collagen, reduces fine lines
4. Rich Night Moisturizer - Supports skin barrier repair overnight
5. Eye Cream - Target crow's feet and under-eye aging

WEEKLY TREATMENTS:
- Gentle Chemical Exfoliant (AHA/BHA) - 1x per week for cell turnover
- Hydrating Face Mask - 1-2x per week for moisture boost

NATURAL METHODS:
- Sleep 7-9 hours daily (skin repairs itself at night)
- Exercise regularly to boost circulation
- Eat antioxidant-rich foods (berries, leafy greens, nuts)
- Stay hydrated (aim for 2-3 liters daily)
- Manage stress through yoga, meditation, or hobbies
- Quit smoking (accelerates aging)
- Limit alcohol consumption

TIMELINE:
- Weeks 1-4: Hydration improvement visible
- Weeks 8-12: Retinol benefits emerge, texture improves
- Months 3-6: Visible reduction in fine lines
- Months 6+: Continued collagen production and firmness

EXPECTATIONS:
Anti-aging is a long-term commitment. Fine lines soften gradually. Deep wrinkles improve but may not disappear completely. Prevention is better than correction.`,
    products: [
      "Retinol Night Serum (0.3%) - Boosts collagen production",
      "Vitamin C Morning Serum - Brightens and protects",
      "Hyaluronic Acid Moisturizer - Deep hydration",
      "Broad-spectrum SPF 50 - Essential for sun protection",
    ],
  },
  "Dry-None": {
    routine: `MORNING ROUTINE (5-7 minutes):
1. Hydrating Milk Cleanser - Gentle, won't strip moisture
2. Hydrating Toner or Essence - Prepares skin for serums
3. Hyaluronic Acid + Glycerin Serum - Apply to damp skin for maximum absorption
4. Rich Creamy Moisturizer - Lock in hydration
5. Lightweight Oil or SPF 30 - Final protective layer

EVENING ROUTINE (8-10 minutes):
1. Oil Cleanser - Dissolves makeup and sebum gently
2. Hydrating Milk Cleanser - Second cleanse for thorough removal
3. Hydrating Toner or Essence - Boost hydration levels
4. Hydrating Serum - Apply while skin is still damp
5. Rich Night Moisturizer with Ceramides - Deep nourishment overnight
6. Optional: Facial Oil - Add 2-3 drops for extra moisture

WEEKLY TREATMENTS:
- Hydrating Sheet Mask - 1-2x per week
- Gentle Moisturizing Scrub - 1x per week to remove dead skin
- Rich Hydrating Sleep Mask - 1x per week overnight

NATURAL METHODS:
- Drink plenty of water (at least 2-3 liters daily)
- Use a humidifier in bedroom (especially in dry seasons)
- Avoid hot water (use lukewarm instead)
- Apply moisturizer to damp skin for better absorption
- Eat healthy fats (avocado, salmon, nuts, seeds)
- Get adequate sleep for skin repair
- Limit caffeine and alcohol (dehydrating)

TIMELINE:
- Days 1-3: Initial improved hydration
- Weeks 1-2: Noticeably softer, less tight skin
- Weeks 3-4: Reduced flaking and rough patches
- Weeks 4+: Healthy, radiant complexion maintained

EXPECTATIONS:
Dry skin needs consistent hydration. The barrier repair process takes time. Avoid over-exfoliating as this worsens dryness. Layer hydrating products for best results.`,
    products: [
      "Creamy Cleanser with Ceramides - Gentle and hydrating",
      "Hyaluronic Acid + Glycerin Serum - Intense hydration",
      "Rich Moisturizer with Squalane - Nourishing formula",
      "Weekly Hydrating Mask - Extra moisture boost",
    ],
  },
  "Oily-Acne": {
    routine: `MORNING ROUTINE (5-7 minutes):
1. Oil-Control Gel Cleanser - Removes excess sebum effectively
2. Salicylic Acid Toner (2%) - Prevents pore clogging and breakouts
3. Lightweight Gel Serum - Niacinamide or Azelaic Acid to control sebum
4. Oil-Free Gel Moisturizer - Essential even for oily skin
5. Mattifying Primer with SPF - Reduces shine throughout day

EVENING ROUTINE (7-10 minutes):
1. Makeup Remover or Micellar Water - Gentle first cleanse
2. Oil-Control Foaming Cleanser - Thorough second cleanse
3. Salicylic Acid Treatment - Focus on T-zone and problem areas
4. Spot Treatment - Benzoyl Peroxide on active breakouts
5. Oil-Free Night Moisturizer - Lightweight hydration

WEEKLY TREATMENTS:
- Chemical Exfoliant (BHA/Salicylic Acid) - 2-3x per week
- Purifying Clay Mask - 1x per week to draw out impurities
- Gentle Physical Exfoliant - 1x per week (be careful)

NATURAL METHODS:
- Limit dairy and high-glycemic foods (can trigger breakouts)
- Reduce stress through exercise, yoga, or meditation
- Get 7-8 hours of sleep
- Avoid touching face throughout the day
- Clean hair regularly (oil transfer to face)
- Change pillowcase every 2-3 days
- Limit smoking and alcohol
- Stay hydrated (paradoxically helps regulate sebum)

TIMELINE:
- Weeks 1-3: Oil production begins to regulate
- Weeks 4-8: Visible reduction in breakouts and shine
- Weeks 8-12: Clearer, more balanced complexion
- Months 3+: Maintenance to prevent future breakouts

EXPECTATIONS:
Oily skin with acne requires consistency and patience. Your skin may need less moisturizer than you think. Don't over-dry as this can trigger more oil production. Balance is key.`,
    products: [
      "Oil-Control Gel Cleanser - Removes excess sebum",
      "Salicylic Acid Toner - Prevents breakouts",
      "Lightweight Gel Moisturizer - Won't clog pores",
      "Mattifying Primer with SPF - Reduces shine",
    ],
  },
  "Sensitive-Redness": {
    routine: `MORNING ROUTINE (5-7 minutes):
1. Gentle Milk Cleanser - Very mild, no fragrance
2. Calming Hydrating Toner - Soothing and hydrating
3. Centella Asiatica Serum - Reduces inflammation and redness
4. Barrier-Repair Moisturizer - Strengthens protective layer
5. Mineral Sunscreen SPF 30+ - Physical (not chemical) blocker

EVENING ROUTINE (8-10 minutes):
1. Gentle Oil or Milk Cleanser - One-step cleanse if sensitive
2. Calming Hydrating Toner - Soothe skin immediately
3. Centella or Mugwort Serum - Anti-inflammatory
4. Rich Barrier-Repair Moisturizer - Overnight recovery
5. Optional: Hydrating Oil - Extra soothing layer

WEEKLY TREATMENTS:
- Gentle Hydrating Mask - 1x per week for extra soothing
- Avoid exfoliation entirely or use very gentle methods 1x monthly
- Focus on healing and protection over active treatment

NATURAL METHODS:
- Avoid known triggers (spicy food, extreme temperatures, stress)
- Stay hydrated (drink plenty of water)
- Sleep 7-8 hours for immune system support
- Minimize product usage (less is more)
- Avoid harsh weather without protection
- Manage stress through relaxation techniques
- Eat anti-inflammatory foods (omega-3s, leafy greens)
- Avoid common irritants (alcohol, fragrance, essential oils)

TIMELINE:
- Days 1-3: Visible calming of active redness
- Weeks 1-2: Improved barrier function, less reactivity
- Weeks 3-4: Noticeably less inflamed appearance
- Weeks 4+: Stable, less reactive skin

EXPECTATIONS:
Sensitive skin needs gentle, minimal approach. Avoid trying many new products simultaneously. Introduce one product at a time. Consistency matters more than complex routines. Some redness may be chronic and manageable rather than curable.`,
    products: [
      "Gentle Milk Cleanser - Non-irritating",
      "Centella Asiatica Serum - Soothes inflammation",
      "Barrier-Repair Moisturizer - Strengthens skin",
      "Mineral Sunscreen SPF 30 - Safer for sensitive skin",
    ],
  },
}

export async function POST(req: Request) {
  const { skinType, concern } = await req.json()

  const key = `${skinType}-${concern}`
  const recommendation = skincareDatabase[key]

  if (!recommendation) {
    return Response.json({
      recommendation: `Based on your ${skinType} skin type with ${concern} concerns, here's a comprehensive skincare plan:

BASIC ROUTINE:
Morning: Cleanser → Toner → Serum → Moisturizer → SPF
Evening: Cleanser → Toner → Treatment → Moisturizer

NATURAL METHODS:
- Get 7-9 hours of sleep daily
- Drink 2-3 liters of water
- Exercise 30 minutes daily for circulation
- Manage stress through meditation or yoga
- Eat a balanced diet with omega-3s and antioxidants
- Avoid touching your face
- Change pillowcase every 2-3 days

CONSISTENCY:
Give any routine at least 6-8 weeks before expecting results. Skin cell turnover takes 28 days minimum. Be patient and consistent with your chosen products.

For persistent concerns, consult a licensed dermatologist for professional assessment and prescription options if needed.`,
    })
  }

  return Response.json({ recommendation: recommendation.routine })
}
