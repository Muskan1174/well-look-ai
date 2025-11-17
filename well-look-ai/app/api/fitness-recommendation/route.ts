const fitnessDatabase: Record<string, Record<string, { plan: string; nutrition: string }>> = {
  "Beginner-Muscle Gain-Weight Training": {
    plan: `BEGINNER MUSCLE GAIN PROGRAM (12-week foundation)

FREQUENCY: 3 days per week (Monday, Wednesday, Friday or similar schedule with rest days)
DURATION: 45-60 minutes per session
INTENSITY: Moderate - focus on form over heavy weight

WEEK 1-4: FOUNDATION PHASE
Day 1 - Upper Body Push:
- Bench Press or Push-ups: 3 sets x 8-10 reps
- Incline Dumbbell Press: 3 sets x 8-10 reps
- Tricep Dips or Machine Dips: 3 sets x 10-12 reps
- Overhead Press: 3 sets x 8-10 reps
Rest 90 seconds between sets

Day 2 - Lower Body:
- Squats or Leg Press: 4 sets x 8-10 reps
- Deadlifts (light): 3 sets x 5-6 reps
- Leg Curls: 3 sets x 10-12 reps
- Calf Raises: 3 sets x 12-15 reps
Rest 2 minutes between compound lifts

Day 3 - Upper Body Pull:
- Barbell Rows: 3 sets x 8-10 reps
- Lat Pulldowns: 3 sets x 8-10 reps
- Face Pulls: 3 sets x 12-15 reps
- Bicep Curls: 3 sets x 10-12 reps
Rest 90 seconds between sets

WEEK 5-8: PROGRESSIVE PHASE
- Increase weight by 5-10% if form is maintained
- Add 1-2 reps per set
- Reduce rest periods slightly to 60-90 seconds
- Same exercises, increased intensity

WEEK 9-12: PLATEAU BREAKING PHASE
- Focus on adding 1-2 more reps per set
- Or increase weight by another 5%
- Add advanced variations (incline, decline, tempo)
- Track all lifts in a journal

FORM TIPS:
- Always prioritize form over weight
- Use a mirror to check form
- Start with light weights to master technique
- Warm up with 5-10 minutes cardio
- Do 1-2 warm-up sets before working sets

EQUIPMENT OPTIONS:
Home Gym Minimum: Dumbbells (20-40 lbs), pull-up bar, resistance bands
Gym Equipment: Full access to barbells, dumbbells, machines`,
    nutrition: `NUTRITION FOR MUSCLE GAIN

CALORIC INTAKE:
- Calculate TDEE (Total Daily Energy Expenditure)
- Consume 300-500 calories above maintenance
- Example: If TDEE is 2000, eat 2300-2500 calories daily

MACRONUTRIENT TARGETS:
- Protein: 0.8-1g per lb of body weight (critical for muscle growth)
- Carbs: 1.5-2g per lb of body weight (for energy and recovery)
- Fat: 0.3-0.4g per lb of body weight (for hormones)

SAMPLE DAILY MEAL PLAN (180 lb person, ~3000 calories):
Breakfast: 3 whole eggs + 1 cup oats + banana = 600 cal (30g protein)
Snack: Protein shake + berries = 300 cal (25g protein)
Lunch: 8 oz chicken + 1.5 cups rice + broccoli = 700 cal (50g protein)
Pre-Workout: 2 slices bread + 2 tbsp peanut butter = 400 cal (15g protein)
Post-Workout: Protein shake + 50g carbs = 350 cal (30g protein)
Dinner: 8 oz lean beef + sweet potato + vegetables = 650 cal (50g protein)

Total: ~3000 calories, 200g protein, 350g carbs, 80g fat

KEY FOODS:
Proteins: Chicken, turkey, beef, fish, eggs, dairy, beans
Carbs: Rice, oats, sweet potatoes, pasta, bread, fruits
Fats: Nuts, avocados, olive oil, fatty fish, coconut oil

HYDRATION:
- Drink at least 3-4 liters of water daily
- More if you're sweating heavily during workouts
- Electrolytes during intense or long sessions

SUPPLEMENTS (OPTIONAL):
- Creatine Monohydrate: 5g daily (proven, safe, effective)
- Protein Powder: Convenient for hitting protein targets
- Multivitamin: Fill nutritional gaps
- Omega-3s: Support recovery and health`,
  },
  "Beginner-Weight Loss-Running": {
    plan: `BEGINNER WEIGHT LOSS PROGRAM (12-week transformation)

FREQUENCY: 4-5 days per week
DURATION: 30-45 minutes per session
INTENSITY: Mix of cardio and light strength

WEEK 1-4: CONSISTENCY BUILDING PHASE
Day 1 - Easy Run/Walk:
- 5 minute warm-up walk
- 20 minutes easy pace (can hold conversation)
- 5 minute cool-down walk
Total: 30 minutes

Day 2 - Full Body Strength:
- Squats: 3 sets x 12-15 reps
- Push-ups: 3 sets x 8-12 reps
- Bent-over rows: 3 sets x 12 reps
- Planks: 3 sets x 30-45 seconds
Total: 30 minutes

Day 3 - Rest or light yoga (20-30 minutes)

Day 4 - Interval Training:
- 5 minute warm-up
- Alternate: 1 minute moderate, 1 minute easy (repeat 10 times)
- 5 minute cool-down
Total: 25 minutes

Day 5 - Full Body Strength (same as Day 2)

WEEK 5-8: INTENSITY INCREASE PHASE
- Increase running pace slightly or add 5 more minutes
- Add 2-3 more reps to strength exercises
- Reduce rest periods by 15-20 seconds
- Same structure, increased effort

WEEK 9-12: PLATEAU BREAKING PHASE
- Add HIIT sessions (High Intensity Interval Training)
- Progress to: 30 seconds hard, 30 seconds easy (15 rounds)
- Increase strength exercise weight by 10-20%
- Track progress weekly

EQUIPMENT:
At Home: Bodyweight, resistance bands, dumbbells (optional)
Gym: Treadmill, elliptical, machines, free weights
Outdoor: Just you, open space`,
    nutrition: `NUTRITION FOR WEIGHT LOSS

CALORIC DEFICIT:
- Calculate TDEE (Total Daily Energy Expenditure)
- Consume 300-500 calories BELOW maintenance
- Example: If TDEE is 2000, eat 1500-1700 calories daily
- Never go below 1200 calories (minimum for nutrition)

MACRONUTRIENT TARGETS:
- Protein: 0.8-1g per lb of body weight (preserves muscle)
- Carbs: 1-1.5g per lb of body weight (fuel for workouts)
- Fat: 0.3g per lb of body weight (hormonal support)

SAMPLE DAILY MEAL PLAN (180 lb person, ~1700 calories):
Breakfast: 2 whole eggs + 1 cup oats = 350 cal (20g protein)
Snack: Greek yogurt + berries = 150 cal (15g protein)
Lunch: 6 oz grilled chicken + 1 cup brown rice + broccoli = 550 cal (45g protein)
Snack: Apple + 1 tbsp almond butter = 200 cal (4g protein)
Dinner: 6 oz fish + sweet potato + salad = 450 cal (40g protein)

Total: ~1700 calories, 124g protein, 200g carbs, 50g fat

KEY STRATEGIES:
- Fill half your plate with vegetables
- Choose lean proteins
- Drink water before meals (natural appetite suppressor)
- Eat slowly and mindfully
- Don't skip meals (leads to binging)
- Plan meals ahead to avoid impulsive choices

HYDRATION:
- Drink 3-4 liters of water daily
- Green tea can boost metabolism slightly

COMMON MISTAKES TO AVOID:
- Too aggressive calorie deficit (unsustainable)
- Eliminating entire food groups
- Not tracking food accurately
- Comparing progress to others
- Expecting overnight results`,
  },
  "Intermediate-Muscle Gain-Weight Training": {
    plan: `INTERMEDIATE MUSCLE GAIN PROGRAM (16-week push/pull/legs split)

FREQUENCY: 4-5 days per week
DURATION: 60-75 minutes per session
INTENSITY: Heavy - focus on progressive overload

PUSH DAY (Chest, Shoulders, Triceps):
- Barbell Bench Press: 4 sets x 5-6 reps (heavy)
- Incline Dumbbell Press: 4 sets x 6-8 reps
- Flat Barbell Bench Press (variation): 3 sets x 8-10 reps
- Overhead Press: 3 sets x 6-8 reps
- Lateral Raises: 3 sets x 12-15 reps
- Tricep Rope Pushdowns: 3 sets x 10-12 reps
- Overhead Tricep Extension: 3 sets x 10-12 reps

PULL DAY (Back, Biceps):
- Deadlifts: 3 sets x 3-5 reps (heavy)
- Barbell Bent-Over Rows: 4 sets x 5-6 reps
- Weighted Pull-ups: 4 sets x 6-8 reps
- Underhand Barbell Rows: 3 sets x 8-10 reps
- Face Pulls: 3 sets x 12-15 reps
- Barbell Curls: 3 sets x 6-8 reps
- Dumbbell Hammer Curls: 3 sets x 8-10 reps

LEG DAY:
- Barbell Squats: 4 sets x 5-6 reps (heavy)
- Romanian Deadlifts: 3 sets x 5-6 reps
- Leg Press: 3 sets x 8-10 reps
- Leg Curls: 3 sets x 10-12 reps
- Leg Extensions: 3 sets x 10-12 reps
- Calf Raises: 3 sets x 15-20 reps
- Planks or Ab Wheel: 3 sets x 30-60 seconds

PROGRESSION STRATEGY:
- Track every single lift in a journal
- Aim to add 1-2 reps or 5-10 lbs every week
- Use RPE (Rate of Perceived Exertion) - work at 7-9/10 difficulty
- Deload week every 4-5 weeks (reduce volume by 40%)`,
    nutrition: `NUTRITION FOR ADVANCED MUSCLE GAIN

CALORIC INTAKE:
- Consume 400-600 calories above TDEE
- Track calories using app like MyFitnessPal
- Adjust weekly based on weight (aim for 0.5-1 lb gain per week)

MACRONUTRIENTS:
- Protein: 1-1.2g per lb of body weight
- Carbs: 2-3g per lb of body weight (higher during bulks)
- Fat: 0.35-0.5g per lb of body weight

ADVANCED NUTRITION STRATEGIES:
- Carb cycle: Higher carbs on workout days, lower on rest days
- Meal timing: Eat carbs + protein within 1-2 hours post-workout
- Periodize calories: Slightly higher on leg days (higher energy demand)
- Use liquid calories (mass gainer shakes) for easy calorie surplus

SAMPLE ADVANCED MEAL PLAN (200 lb person, ~3500 calories):
Meal 1: 4 whole eggs + 2 cups oats = 750 cal
Meal 2: 10 oz chicken + 2 cups rice = 850 cal
Meal 3: Protein shake + banana + PB = 500 cal
Meal 4: 10 oz beef + sweet potato + veggies = 800 cal
Meal 5: 8 oz fish + 1.5 cups pasta = 600 cal

SUPPLEMENTATION RECOMMENDATIONS:
- Creatine: 5g daily (proven, safe)
- Protein Powder: Fill gaps in nutrition
- Multivitamin: Insurance policy
- Omega-3s: Recovery and health
- Beta-Alanine: Endurance in sets`,
  },
  "Advanced-Weight Loss-CrossFit": {
    plan: `ADVANCED WEIGHT LOSS PROGRAM (Metabolic Conditioning)

FREQUENCY: 5-6 days per week
DURATION: 45-60 minutes per session
INTENSITY: High - competitive, measurable workouts

WEEKLY STRUCTURE:
Monday - Strength Focus:
- 5x3 Heavy Barbell Lift (Squat/Bench/Deadlift)
- 12 minute AMRAP (As Many Rounds As Possible)
  - 10 Burpees
  - 15 Kettlebell Swings
  - 20 Wall Balls

Tuesday - Conditioning:
- For Time (race against clock):
  - 500m Row
  - 40 Box Jumps
  - 30 Dumbbell Thrusters
  - 20 Pull-ups
  - 10 Muscle-ups
- Track time and try to beat it weekly

Wednesday - Active Recovery:
- 30 minute easy walk/yoga
- Mobility work
- Light stretching

Thursday - Metabolic Circuit:
- EMOM (Every Minute On the Minute) for 20 minutes:
  - Min 1: 15 Calories on Assault Bike
  - Min 2: 20 Double-Unders
  - Min 3: 10 Power Cleans
  - Min 4: 15 Sit-ups
- Remaining time = rest

Friday - Strength + Volume:
- 3x5 Front Squats
- 4x8 Bench Press
- 3x10 Rows
- 3x12 Dumbbell Work

Saturday - Hero WOD (Workout Of the Day):
- High volume, high intensity 30-45 min workout
- Example: AMRAP 30 - 3 Thrusters, 3 Burpees, 6 Thrusters, 6 Burpees... (increasing by 3)

Sunday - Complete Rest or Light Mobility

PROGRESSION:
- Track all workouts in a log
- Always try to beat previous scores
- Add reps, weight, or reduce time weekly`,
    nutrition: `NUTRITION FOR ADVANCED WEIGHT LOSS

CALORIC DEFICIT:
- Consume 500-750 calories below TDEE
- Higher volume training can handle deeper deficit
- Typical: 1500-1800 calories daily for most adults

MACRONUTRIENTS:
- Protein: 1-1.2g per lb of body weight (preserve muscle during cut)
- Carbs: 1-1.5g per lb of body weight (fuel intense training)
- Fat: 0.3-0.4g per lb of body weight

MEAL TIMING FOR PERFORMANCE:
- Pre-Workout (30-60 min before): 30g carbs + 10g protein
- Post-Workout (within 60 min): 40g protein + 60g carbs
- This supports performance and recovery

SAMPLE ADVANCED MEAL PLAN (180 lb person, ~1700 calories):
Pre-Workout: 2 slices toast + 1 tbsp honey = 200 cal
Post-Workout: Protein shake + 50g carbs = 350 cal
Meal 1: 7 oz chicken + 1.5 cups rice = 550 cal (50g protein)
Meal 2: 5 oz salmon + sweet potato + broccoli = 450 cal (40g protein)
Meal 3: Lean beef + 1 cup brown rice + veggies = 450 cal (40g protein)

Total: ~2000 calories, 170g protein, 200g carbs, 50g fat

HYDRATION & PERFORMANCE:
- Drink 4-5 liters of water daily
- Add electrolytes on training days
- Monitor urine color (pale yellow = well hydrated)

SUSTAINABILITY:
- This is a lifestyle, not a quick fix
- Aim for 1-2 lbs weight loss per week
- Expect plateaus - stay consistent
- Adjust calories every 2-4 weeks if progress stalls`,
  },
}

export async function POST(req: Request) {
  const { fitnessLevel, goal, activityType } = await req.json()

  const key = `${fitnessLevel}-${goal}-${activityType}`
  const recommendation = fitnessDatabase[key]

  if (!recommendation) {
    return Response.json({
      plan: `Based on your ${fitnessLevel} fitness level, goal of ${goal}, and preference for ${activityType}:

BASIC STRUCTURE:
- Frequency: 3-5 days per week based on experience
- Duration: 30-60 minutes per session
- Intensity: Progressive overload (gradually increase weight, reps, or intensity)

FORM AND TECHNIQUE:
- Always prioritize form over weight or speed
- Video yourself to check form
- Consider hiring a trainer for form assessment
- Warm up 5-10 minutes before every session

PROGRESSION:
- Track every workout
- Add 1-2 reps or 5-10 lbs every week
- Vary exercises every 4-6 weeks to prevent plateaus
- Deload every 4-6 weeks (reduce volume by 40%)

CONSISTENCY IS KEY:
- Show up even when motivation is low
- Results take 6-8 weeks to become visible
- Combine training with proper nutrition and sleep
- Join a community for accountability`,
    })
  }

  return Response.json({
    recommendation: recommendation.plan,
    nutrition: recommendation.nutrition,
  })
}
