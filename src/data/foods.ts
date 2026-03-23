import { Food } from "@/types";

export const foods: Food[] = [
  // Recommended — Protein Sources
  { name: "Moong Dal", emoji: "🫘", category: "Protein", type: "recommended", why: "Rich in plant protein and fiber. Has a low glycemic index, meaning it releases sugar slowly and keeps you full longer." },
  { name: "Toor Dal", emoji: "🫘", category: "Protein", type: "recommended", why: "Excellent source of protein and iron. Helps maintain muscle mass and provides steady energy." },
  { name: "Paneer (Cottage Cheese)", emoji: "🧀", category: "Protein", type: "recommended", why: "High in protein and calcium. Helps build muscle and strengthen bones. Low in carbs, so it doesn't spike sugar." },
  { name: "Curd (Dahi)", emoji: "🥛", category: "Protein", type: "recommended", why: "Contains probiotics for gut health and calcium for bones. Use low-fat or skimmed milk curd for best results." },
  { name: "Sprouts", emoji: "🌱", category: "Protein", type: "recommended", why: "Power-packed with protein, fiber, and vitamins. Very low in calories and excellent for blood sugar control." },
  { name: "Rajmah (Kidney Beans)", emoji: "🫘", category: "Protein", type: "recommended", why: "Rich in protein, fiber, and iron. Keeps you full and helps stabilize blood sugar. Great in curries with roti." },
  { name: "Chole (Chickpeas)", emoji: "🫘", category: "Protein", type: "recommended", why: "High in protein and fiber. Keeps blood sugar stable. A staple North Indian protein source for vegetarians." },
  { name: "Buttermilk (Chaas)", emoji: "🥛", category: "Hydration", type: "recommended", why: "Light, cooling, and probiotic-rich. Made from 1 part skimmed curd + 3 parts water. Great for digestion and hydration." },

  // Recommended — Fiber & Grains
  { name: "Oats", emoji: "🥣", category: "Fiber", type: "recommended", why: "Rich in beta-glucan fiber that lowers cholesterol and slows sugar absorption. Great for heart health." },
  { name: "Daliya (Broken Wheat)", emoji: "🌾", category: "Fiber", type: "recommended", why: "Lower glycemic index than rice. Use instead of rice for better blood sugar control." },
  { name: "Millets (Bajra, Jowar, Ragi)", emoji: "🌾", category: "Fiber", type: "recommended", why: "Ancient grains rich in fiber, iron, and calcium. Use in place of rice for better blood sugar management." },
  { name: "Whole Wheat Roti", emoji: "🫓", category: "Fiber", type: "recommended", why: "Prefer atta roti over rice or maida bread. Eat without ghee to keep calories in check. 2 rotis per meal is ideal." },

  // Recommended — Vegetables
  { name: "Lauki (Bottle Gourd)", emoji: "🥒", category: "Vegetables", type: "recommended", why: "Very low in calories, rich in water and fiber. Excellent for heart health and weight management." },
  { name: "Karela (Bitter Gourd)", emoji: "🥬", category: "Vegetables", type: "recommended", why: "Contains natural compounds that act like insulin. Traditionally used for blood sugar support in India." },
  { name: "Spinach (Palak)", emoji: "🥬", category: "Vegetables", type: "recommended", why: "Rich in iron, folate, and antioxidants. Helps maintain healthy blood pressure and supports heart health." },
  { name: "Methi (Fenugreek)", emoji: "🌿", category: "Vegetables", type: "recommended", why: "Fenugreek seeds and leaves help lower blood sugar. Soaking seeds overnight and drinking the water is beneficial." },
  { name: "Raw Vegetables (Salad)", emoji: "🥗", category: "Vegetables", type: "recommended", why: "Include raw tomato, onion, cucumber, cabbage, carrot, capsicum with every meal. Adds fiber with almost zero calories." },
  { name: "Cauliflower (Gobi)", emoji: "🥦", category: "Vegetables", type: "recommended", why: "Low in carbs and calories. Rich in vitamins C and K. A great vegetable for blood sugar management." },

  // Recommended — Healthy Fats & Nuts
  { name: "Almonds (Soaked)", emoji: "🥜", category: "Healthy Fats", type: "recommended", why: "Soak overnight for easier digestion. Rich in vitamin E and magnesium. 5-6 daily helps control blood sugar." },
  { name: "Walnuts", emoji: "🥜", category: "Healthy Fats", type: "recommended", why: "Rich in omega-3 fatty acids. Support brain health and reduce inflammation. 3-4 daily is ideal." },
  { name: "Flaxseeds (Alsi)", emoji: "🌰", category: "Healthy Fats", type: "recommended", why: "Excellent source of omega-3 and fiber. Help lower cholesterol and support heart health. Add 1 tbsp to curd or salad." },
  { name: "Pumpkin Seeds", emoji: "🌰", category: "Healthy Fats", type: "recommended", why: "Rich in magnesium and zinc. Help regulate blood sugar and support immune function." },

  // Recommended — Fruits (eat often)
  { name: "Apple, Pear, Guava", emoji: "🍎", category: "Fruits", type: "recommended", why: "Low glycemic fruits that are safe to eat daily. Rich in fiber. Eat whole, not as juice, to get the full fiber benefit." },
  { name: "Papaya, Orange", emoji: "🍊", category: "Fruits", type: "recommended", why: "Good sources of vitamin C and fiber. Eat in moderate portions. Avoid drinking as juice — eat whole." },

  // Foods to Limit — Sugary
  { name: "Sugar, Glucose, Jaggery, Honey", emoji: "🍯", category: "Sugars", type: "limit", why: "All forms of sugar spike blood sugar rapidly. Jaggery and honey are NOT healthier alternatives for diabetics — they have the same effect." },
  { name: "Sweets & Mithai", emoji: "🍬", category: "Sugary Foods", type: "limit", why: "High in sugar and refined carbs. Can cause rapid blood sugar spikes. Try to have only on special occasions in very small amounts." },
  { name: "Cakes, Pastries, Chocolates", emoji: "🍰", category: "Sugary Foods", type: "limit", why: "Made with refined flour, sugar, and butter. Very high glycemic index and no nutritional benefit. Avoid regularly." },
  { name: "Sweet/Cream Biscuits", emoji: "🍪", category: "Sugary Foods", type: "limit", why: "High in sugar, maida, and unhealthy fats. Even 2-3 biscuits with tea add significant sugar. Choose plain rusk or roasted makhana instead." },
  { name: "Jam, Jellies, Ice Cream", emoji: "🍧", category: "Sugary Foods", type: "limit", why: "Concentrated sugar with no fiber to slow absorption. Causes rapid blood sugar spikes." },

  // Foods to Limit — Drinks
  { name: "Fruit Juices", emoji: "🧃", category: "Sugary Drinks", type: "limit", why: "Even natural juices have concentrated sugar without fiber. Eat whole fruits instead — the fiber slows sugar absorption." },
  { name: "Sugary Tea/Coffee", emoji: "☕", category: "Sugary Drinks", type: "limit", why: "Added sugar in chai adds up through the day. Switch to no sugar — your taste buds adjust in 2 weeks." },
  { name: "Cold Drinks, Sherbets", emoji: "🥤", category: "Sugary Drinks", type: "limit", why: "A single bottle can contain 10+ teaspoons of sugar. One of the biggest contributors to blood sugar problems." },

  // Foods to Limit — Fats & Fried
  { name: "Fried Foods (Pakoras, Samosas)", emoji: "🍟", category: "Fried Foods", type: "limit", why: "High in unhealthy fats and calories. Can raise cholesterol and increase heart risk. Try baked or air-fried versions." },
  { name: "Butter, Cream of Milk", emoji: "🧈", category: "High Fat", type: "limit", why: "High in saturated fat. Use minimal ghee (1 tsp max) for cooking. Prefer skimmed milk over full cream." },
  { name: "Coconut & Groundnuts (excess)", emoji: "🥥", category: "High Fat", type: "limit", why: "High in calories and fats. Small amounts are fine but avoid using excessively in cooking." },

  // Foods to Limit — Starchy
  { name: "Potato, Sweet Potato, Tapioca", emoji: "🥔", category: "Starchy Vegetables", type: "limit", why: "Very high in starch which converts to sugar quickly. If eating potato, have it in small amounts with fiber-rich foods." },
  { name: "White Bread & Maida Products", emoji: "🍞", category: "Refined Foods", type: "limit", why: "Refined flour spikes blood sugar quickly. Switch to whole wheat roti. Avoid naan, kulcha, and white bread." },
  { name: "White Rice (excess)", emoji: "🍚", category: "Refined Foods", type: "limit", why: "High glycemic index. Replace with daliya, millets, or brown rice. If eating white rice, keep portion to half a katori." },
  { name: "Chips & Namkeen", emoji: "🍿", category: "Refined Snacks", type: "limit", why: "High in salt, oil, and refined carbs. High sodium increases blood pressure. Try roasted makhana or nuts instead." },

  // Foods to Limit — High-Sugar Fruits
  { name: "Banana, Mango, Custard Apple", emoji: "🍌", category: "High-Sugar Fruits", type: "limit", why: "Higher in natural sugars than other fruits. Have occasionally in small portions. Prefer apple, guava, or pear instead." },
];
