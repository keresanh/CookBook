/**
 * Provides sample recipe data for initial app population and demonstration.
 * Used on first app load to populate LocalStorage if empty.
 */

export const sampleRecipes = [
  {
    id: "sample-1",
    title: "Earthy Mushroom Risotto",
    description: "A rich, creamy Italian rice dish cooked with wild forest mushrooms and fresh herbs.",
    category: "Lunch",
    calories: 420,
    cookingTime: 35,
    difficulty: "Medium",
    ingredients: [
      "1 cup Arborio rice",
      "2 cups vegetable broth (warm)",
      "200g wild mushrooms (sliced)",
      "1 small onion (chopped)",
      "2 cloves garlic (minced)",
      "2 tbsp olive oil",
      "1 tbsp butter",
      "1/4 cup grated Parmesan cheese",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Sauté onions and garlic in olive oil until soft.",
      "Add mushrooms and cook until golden brown.",
      "Stir in arborio rice and toast for 2 minutes.",
      "Gradually add warm broth, one ladle at a time, stirring constantly until absorbed.",
      "Once rice is tender, stir in butter and Parmesan cheese. Season and serve."
    ],
    imageUrl: "",
    videoUrl: "https://files.catbox.moe/iag56k.mp4",
    isFavourite: false,
    rating: 4
  },
  {
    id: "sample-2",
    title: "Warm Apple Cinnamon Oatmeal",
    description: "A warm and comforting breakfast bowl topped with caramelized apples and walnut chunks.",
    category: "Breakfast",
    calories: 290,
    cookingTime: 15,
    difficulty: "Easy",
    ingredients: [
      "1/2 cup rolled oats",
      "1 cup almond milk",
      "1 apple (diced)",
      "1 tsp cinnamon",
      "1 tbsp maple syrup",
      "Handful of walnuts"
    ],
    instructions: [
      "In a small saucepan, bring almond milk to a boil.",
      "Stir in oats and cook on low heat for 5-7 minutes until creamy.",
      "In a separate pan, cook diced apples with cinnamon and a splash of water until tender.",
      "Top oatmeal with the warm cinnamon apples, walnuts, and a drizzle of maple syrup."
    ],
    imageUrl: "",
    videoUrl: "https://files.catbox.moe/hxflma.mp4",
    isFavourite: true,
    rating: 5
  },
  {
    id: "sample-3",
    title: "Fudgy Earthy Cocoa Brownies",
    description: "Rich, dense chocolate brownies with a crackly top and an intense chocolate flavor.",
    category: "Dessert",
    calories: 320,
    cookingTime: 25,
    difficulty: "Hard",
    ingredients: [
      "1/2 cup unsalted butter (melted)",
      "1 cup granulated sugar",
      "2 large eggs",
      "1 tsp vanilla extract",
      "1/3 cup unsweetened cocoa powder",
      "1/2 cup all-purpose flour",
      "1/4 tsp salt",
      "1/4 tsp baking powder"
    ],
    instructions: [
      "Preheat oven to 350°F (175°C) and grease an 8-inch square pan.",
      "Mix melted butter, sugar, eggs, and vanilla in a bowl.",
      "Whisk in cocoa powder, flour, salt, and baking powder until smooth.",
      "Spread batter evenly into the prepared pan.",
      "Bake for 20-22 minutes until a toothpick inserted in the center comes out with a few fudgy crumbs."
    ],
    imageUrl: "",
    videoUrl: "https://files.catbox.moe/iag56k.mp4",
    isFavourite: false,
    rating: 3
  }
];
