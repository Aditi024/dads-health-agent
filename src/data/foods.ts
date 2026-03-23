import { Food } from "@/types";

export const foods: Food[] = [
  // Recommended Foods
  { name: "Moong Dal", emoji: "🫘", category: "Protein", type: "recommended", why: "Rich in plant protein and fiber. Has a low glycemic index, meaning it releases sugar slowly and keeps you full longer." },
  { name: "Toor Dal", emoji: "🫘", category: "Protein", type: "recommended", why: "Excellent source of protein and iron. Helps maintain muscle mass and provides steady energy." },
  { name: "Paneer", emoji: "🧀", category: "Protein", type: "recommended", why: "High in protein and calcium. Helps build muscle and strengthen bones. Low in carbs, so it doesn't spike sugar." },
  { name: "Curd (Dahi)", emoji: "🥛", category: "Protein", type: "recommended", why: "Contains probiotics for gut health and calcium for bones. Helps improve digestion and supports immunity." },
  { name: "Sprouts", emoji: "🌱", category: "Protein", type: "recommended", why: "Power-packed with protein, fiber, and vitamins. Very low in calories and excellent for blood sugar control." },
  { name: "Oats", emoji: "🥣", category: "Fiber", type: "recommended", why: "Rich in beta-glucan fiber that lowers cholesterol and slows sugar absorption. Great for heart health." },
  { name: "Daliya (Broken Wheat)", emoji: "🌾", category: "Fiber", type: "recommended", why: "Lower glycemic index than rice. Rich in fiber that helps control blood sugar and keeps digestion healthy." },
  { name: "Millets (Bajra, Jowar, Ragi)", emoji: "🌾", category: "Fiber", type: "recommended", why: "Ancient grains rich in fiber, iron, and calcium. Help manage blood sugar and are gluten-free." },
  { name: "Lauki (Bottle Gourd)", emoji: "🥒", category: "Vegetables", type: "recommended", why: "Very low in calories, rich in water and fiber. Excellent for heart health and weight management." },
  { name: "Karela (Bitter Gourd)", emoji: "🥬", category: "Vegetables", type: "recommended", why: "Contains natural compounds that act like insulin. Traditionally used for blood sugar support in India." },
  { name: "Spinach (Palak)", emoji: "🥬", category: "Vegetables", type: "recommended", why: "Rich in iron, folate, and antioxidants. Helps maintain healthy blood pressure and supports heart health." },
  { name: "Methi (Fenugreek)", emoji: "🌿", category: "Vegetables", type: "recommended", why: "Fenugreek seeds and leaves help lower blood sugar. Also aids digestion and reduces inflammation." },
  { name: "Almonds", emoji: "🥜", category: "Healthy Fats", type: "recommended", why: "Rich in healthy fats, vitamin E, and magnesium. Help control blood sugar and protect the heart." },
  { name: "Walnuts", emoji: "🥜", category: "Healthy Fats", type: "recommended", why: "Rich in omega-3 fatty acids. Support brain health and reduce inflammation. Great for the heart." },
  { name: "Flaxseeds (Alsi)", emoji: "🌰", category: "Healthy Fats", type: "recommended", why: "Excellent source of omega-3 and fiber. Help lower cholesterol and support heart health." },
  { name: "Pumpkin Seeds", emoji: "🌰", category: "Healthy Fats", type: "recommended", why: "Rich in magnesium and zinc. Help regulate blood sugar and support immune function." },

  // Foods to Limit
  { name: "Sweets & Mithai", emoji: "🍬", category: "Sugary Foods", type: "limit", why: "High in sugar and refined carbs. Can cause rapid blood sugar spikes. Try to have only on special occasions in small amounts." },
  { name: "Fruit Juices", emoji: "🧃", category: "Sugary Drinks", type: "limit", why: "Even natural juices have concentrated sugar without fiber. Eat whole fruits instead — the fiber slows sugar absorption." },
  { name: "Fried Foods (Pakoras, Samosas)", emoji: "🍟", category: "Fried Foods", type: "limit", why: "High in unhealthy fats and calories. Can raise cholesterol and increase heart risk. Try baked or air-fried versions occasionally." },
  { name: "Bakery Items (Biscuits, Cakes)", emoji: "🍰", category: "Refined Foods", type: "limit", why: "Made with refined flour (maida) and sugar. Have very high glycemic index and no nutritional benefit." },
  { name: "Sugary Tea/Coffee", emoji: "☕", category: "Sugary Drinks", type: "limit", why: "Added sugar in chai adds up through the day. Try reducing sugar gradually — your taste buds will adjust in 2 weeks." },
  { name: "White Bread & Maida", emoji: "🍞", category: "Refined Foods", type: "limit", why: "Refined flour spikes blood sugar quickly. Switch to whole wheat (atta) roti instead for much better sugar control." },
  { name: "Sugary Cold Drinks", emoji: "🥤", category: "Sugary Drinks", type: "limit", why: "A single bottle can contain 10+ teaspoons of sugar. One of the biggest contributors to blood sugar problems." },
  { name: "Chips & Namkeen", emoji: "🍿", category: "Refined Snacks", type: "limit", why: "High in salt, oil, and refined carbs. High sodium increases blood pressure. Try roasted makhana or nuts instead." },
];
