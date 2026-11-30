// Serving-cost estimates use Nairobi price references, not live checkout prices.
export const PRICE_SOURCES = {
  nairobiSurvey: {
    label: "Nairobi price range (Numbeo)",
    url: "https://www.numbeo.com/food-prices/in/Nairobi",
  },
  kamisBeans: {
    label: "Kawangware market, 25 Nov 2026 (KAMIS)",
    url: "https://kamis.kilimo.go.ke/site/market/10?product=29",
  },
};

const surveyed = (name, why, portion, price) => ({
  name,
  why,
  portion,
  price,
  source: "nairobiSurvey",
});

export const NUTRITION = {
  "weight-loss": {
    summary: "Aim for a modest calorie deficit with high protein and plenty of fibre to stay full.",
    tips: [
      "Fill half your plate with vegetables",
      "Choose boiled or grilled over fried",
      "Drink water before meals",
      "Limit sugary drinks and snacks",
    ],
    foods: [
      surveyed("Lettuce", "Adds volume and fibre to meals", "about 1/5 head", "KSh 10–28"),
      surveyed("Eggs (boiled)", "Filling protein", "2 large eggs", "KSh 26–50"),
      {
        name: "Dry beans (Wairimu)",
        why: "Protein and fibre in one",
        portion: "75 g dry",
        price: "about KSh 9",
        source: "kamisBeans",
      },
      surveyed("Chicken fillet", "Lean protein", "150 g", "KSh 68–180"),
      surveyed("Oranges", "Fruit with vitamin C", "150 g", "KSh 15–72"),
    ],
  },
  "muscle-building": {
    summary: "Eat a balanced diet with enough protein and energy to support training and recovery.",
    tips: [
      "Spread protein across meals",
      "Eat carbohydrates before and after training",
      "Don't skip rest days or sleep",
      "Adjust portions to your needs and appetite",
    ],
    foods: [
      surveyed("Chicken fillet", "Complete protein", "150 g", "KSh 68–180"),
      surveyed("Eggs", "Protein plus healthy fats", "2 large eggs", "KSh 26–50"),
      surveyed("Fresh milk", "Protein and calcium", "250 ml", "KSh 16–39"),
      surveyed("White rice (uncooked)", "Energy for training", "100 g", "KSh 15–35"),
      surveyed("Local cheese", "Protein and fats", "30 g", "KSh 18–81"),
    ],
  },
  strength: {
    summary: "Fuel strength sessions with carbohydrates and protein, and keep meals regular.",
    tips: [
      "Eat a carbohydrate-rich meal 2-3 hours before lifting",
      "Include protein in meals throughout the day",
      "Stay hydrated through the session",
      "Don't train fasted on heavy days if that makes you feel unwell",
    ],
    foods: [
      surveyed("Fresh white bread", "Convenient source of carbohydrates", "125 g", "KSh 15–33"),
      surveyed("Beef", "Protein, iron and creatine", "150 g", "KSh 90–165"),
      {
        name: "Dry beans (Wairimu)",
        why: "Protein and fibre; pair with a staple",
        portion: "75 g dry",
        price: "about KSh 9",
        source: "kamisBeans",
      },
      surveyed("Bananas", "Quick pre-workout carbohydrates and potassium", "250 g", "KSh 18–62"),
      surveyed("Fresh milk", "Protein and calcium", "250 ml", "KSh 16–39"),
    ],
  },
  cardio: {
    summary: "Prioritise carbohydrates for endurance and replace fluids after longer sessions.",
    tips: [
      "Have a carbohydrate-based snack before training",
      "Sip water during longer sessions",
      "Refuel with carbohydrates and protein after",
      "Adjust fluids for heat and exercise duration",
    ],
    foods: [
      surveyed("Bananas", "Fast carbohydrates and potassium", "250 g", "KSh 18–62"),
      surveyed("White rice (uncooked)", "Carbohydrates for energy stores", "100 g", "KSh 15–35"),
      surveyed("Fresh white bread", "Convenient carbohydrates", "125 g", "KSh 15–33"),
      surveyed("Oranges", "Fruit and fluid", "150 g", "KSh 15–72"),
      surveyed("Boiled eggs", "Protein for recovery", "2 large eggs", "KSh 26–50"),
    ],
  },
  "general-fitness": {
    summary: "Build balanced meals with carbohydrates, protein and vegetables.",
    tips: [
      "Include vegetables, a protein source and a staple",
      "Eat regular meals that suit your routine",
      "Drink water throughout the day",
      "Keep highly processed snacks occasional",
    ],
    foods: [
      surveyed("White rice (uncooked)", "A familiar carbohydrate staple", "100 g", "KSh 15–35"),
      surveyed("Lettuce", "Vegetable option with fibre", "about 1/5 head", "KSh 10–28"),
      surveyed("Eggs", "Accessible protein", "2 large eggs", "KSh 26–50"),
      surveyed("Chicken fillet", "Lean protein", "150 g", "KSh 68–180"),
      surveyed("Tomatoes", "Vegetable for meals and sauces", "200 g", "KSh 16–40"),
      surveyed("Potatoes", "Filling carbohydrate staple", "200 g", "KSh 20–60"),
    ],
  },
};
