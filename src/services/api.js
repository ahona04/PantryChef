import axios from 'axios';

// Mock recipe data for development and fallback
const mockRecipes = [
  {
    id: 1,
    title: "Pasta Carbonara",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
    readyInMinutes: 25,
    servings: 4,
    healthScore: 85,
    pricePerServing: 2.5,
    cuisines: ["Italian"],
    dishTypes: ["main course"],
    diets: [],
    ingredients: [
      { id: 1, name: "spaghetti", amount: 400, unit: "g", aisle: "pasta and rice" },
      { id: 2, name: "eggs", amount: 4, unit: "large", aisle: "dairy" },
      { id: 3, name: "bacon", amount: 200, unit: "g", aisle: "meat" },
      { id: 4, name: "parmesan cheese", amount: 100, unit: "g", aisle: "dairy" },
      { id: 5, name: "black pepper", amount: 1, unit: "tsp", aisle: "spices" }
    ],
    instructions: [
      "Bring a large pot of salted water to boil and cook spaghetti according to package directions.",
      "While pasta cooks, cut bacon into small pieces and cook in a large skillet until crispy.",
      "In a bowl, whisk together eggs, grated parmesan, and black pepper.",
      "Drain pasta, reserving 1 cup of pasta water.",
      "Add hot pasta to the skillet with bacon, remove from heat.",
      "Quickly stir in egg mixture, adding pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra parmesan and black pepper."
    ],
    nutrition: {
      calories: 650,
      protein: 25,
      carbs: 75,
      fat: 30
    }
  },
  {
    id: 2,
    title: "Vegetarian Stir Fry",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    readyInMinutes: 20,
    servings: 2,
    healthScore: 95,
    pricePerServing: 1.8,
    cuisines: ["Asian"],
    dishTypes: ["main course"],
    diets: ["vegetarian"],
    ingredients: [
      { id: 6, name: "broccoli", amount: 200, unit: "g", aisle: "vegetables" },
      { id: 7, name: "carrots", amount: 150, unit: "g", aisle: "vegetables" },
      { id: 8, name: "bell peppers", amount: 100, unit: "g", aisle: "vegetables" },
      { id: 9, name: "soy sauce", amount: 30, unit: "ml", aisle: "condiments" },
      { id: 10, name: "garlic", amount: 3, unit: "cloves", aisle: "vegetables" },
      { id: 11, name: "ginger", amount: 1, unit: "tbsp", aisle: "vegetables" },
      { id: 12, name: "vegetable oil", amount: 15, unit: "ml", aisle: "oil" }
    ],
    instructions: [
      "Wash and cut all vegetables into bite-sized pieces.",
      "Heat oil in a wok or large skillet over high heat.",
      "Add minced garlic and ginger, stir for 30 seconds until fragrant.",
      "Add vegetables and stir-fry for 5-7 minutes until crisp-tender.",
      "Add soy sauce and continue cooking for 2 minutes.",
      "Serve hot over rice or noodles."
    ],
    nutrition: {
      calories: 180,
      protein: 8,
      carbs: 25,
      fat: 8
    }
  },
  {
    id: 3,
    title: "Chicken Caesar Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    readyInMinutes: 15,
    servings: 2,
    healthScore: 90,
    pricePerServing: 3.2,
    cuisines: ["American"],
    dishTypes: ["salad"],
    diets: ["gluten free"],
    ingredients: [
      { id: 13, name: "chicken breast", amount: 200, unit: "g", aisle: "meat" },
      { id: 14, name: "romaine lettuce", amount: 200, unit: "g", aisle: "vegetables" },
      { id: 15, name: "parmesan cheese", amount: 50, unit: "g", aisle: "dairy" },
      { id: 16, name: "olive oil", amount: 30, unit: "ml", aisle: "oil" },
      { id: 17, name: "lemon juice", amount: 15, unit: "ml", aisle: "condiments" },
      { id: 18, name: "garlic", amount: 2, unit: "cloves", aisle: "vegetables" },
      { id: 19, name: "black pepper", amount: 1, unit: "tsp", aisle: "spices" }
    ],
    instructions: [
      "Season chicken breast with salt and pepper, then grill or pan-fry until cooked through.",
      "Wash and chop romaine lettuce into bite-sized pieces.",
      "Make dressing by whisking together olive oil, lemon juice, minced garlic, and black pepper.",
      "Slice cooked chicken into strips.",
      "Toss lettuce with dressing, top with chicken and shaved parmesan.",
      "Serve immediately."
    ],
    nutrition: {
      calories: 320,
      protein: 35,
      carbs: 8,
      fat: 18
    }
  }
];

// Common ingredients for autocomplete
const commonIngredients = [
  "chicken", "beef", "pork", "salmon", "tuna", "eggs", "milk", "cheese", "yogurt",
  "bread", "rice", "pasta", "potatoes", "onions", "garlic", "tomatoes", "carrots",
  "broccoli", "spinach", "lettuce", "bell peppers", "mushrooms", "apples", "bananas",
  "oranges", "lemons", "limes", "olive oil", "butter", "flour", "sugar", "salt",
  "black pepper", "basil", "oregano", "thyme", "rosemary", "cumin", "paprika",
  "soy sauce", "vinegar", "honey", "maple syrup", "nuts", "seeds", "beans", "lentils"
];

class RecipeAPI {
  constructor() {
    this.baseURL = 'https://api.spoonacular.com/recipes';
    this.apiKey = process.env.REACT_APP_SPOONACULAR_API_KEY;
    this.useMockData = !this.apiKey; // Use mock data if no API key
  }

  async searchRecipes(ingredients, dietaryPreferences = {}) {
    if (this.useMockData) {
      return this.searchMockRecipes(ingredients, dietaryPreferences);
    }

    try {
      const ingredientString = ingredients.map(ing => ing.name).join(',');
      const dietString = this.buildDietString(dietaryPreferences);
      
      const response = await axios.get(`${this.baseURL}/findByIngredients`, {
        params: {
          apiKey: this.apiKey,
          ingredients: ingredientString,
          number: 20,
          ranking: 2, // Maximize used ingredients
          ignorePantry: true
        }
      });

      // Get detailed recipe information
      const recipeIds = response.data.map(recipe => recipe.id);
      const detailedRecipes = await this.getRecipeDetails(recipeIds);
      
      return this.filterByDietaryPreferences(detailedRecipes, dietaryPreferences);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      return this.searchMockRecipes(ingredients, dietaryPreferences);
    }
  }

  async getRecipeDetails(recipeIds) {
    if (this.useMockData) {
      return mockRecipes;
    }

    try {
      const response = await axios.get(`${this.baseURL}/informationBulk`, {
        params: {
          apiKey: this.apiKey,
          ids: recipeIds.join(',')
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      return mockRecipes;
    }
  }

  searchMockRecipes(ingredients, dietaryPreferences) {
    let filteredRecipes = mockRecipes;

    // Filter by dietary preferences
    if (dietaryPreferences.vegetarian) {
      filteredRecipes = filteredRecipes.filter(recipe => 
        recipe.diets.includes('vegetarian')
      );
    }

    if (dietaryPreferences.glutenFree) {
      filteredRecipes = filteredRecipes.filter(recipe => 
        recipe.diets.includes('gluten free')
      );
    }

    // Calculate match percentage for each recipe
    const recipesWithMatch = filteredRecipes.map(recipe => {
      const availableIngredients = ingredients.map(ing => ing.name.toLowerCase());
      const recipeIngredients = recipe.ingredients.map(ing => ing.name.toLowerCase());
      
      const matchedIngredients = recipeIngredients.filter(ingredient =>
        availableIngredients.some(available => 
          available.includes(ingredient) || ingredient.includes(available)
        )
      );

      const matchPercentage = (matchedIngredients.length / recipeIngredients.length) * 100;
      const missingIngredients = recipeIngredients.filter(ingredient =>
        !matchedIngredients.includes(ingredient)
      );

      return {
        ...recipe,
        matchPercentage: Math.round(matchPercentage),
        matchedIngredients,
        missingIngredients
      };
    });

    // Sort by match percentage (highest first)
    return recipesWithMatch.sort((a, b) => b.matchPercentage - a.matchPercentage);
  }

  buildDietString(preferences) {
    const diets = [];
    if (preferences.vegetarian) diets.push('vegetarian');
    if (preferences.vegan) diets.push('vegan');
    if (preferences.glutenFree) diets.push('gluten free');
    if (preferences.dairyFree) diets.push('dairy free');
    return diets.join(',');
  }

  filterByDietaryPreferences(recipes, preferences) {
    return recipes.filter(recipe => {
      if (preferences.vegetarian && !recipe.diets.includes('vegetarian')) return false;
      if (preferences.vegan && !recipe.diets.includes('vegan')) return false;
      if (preferences.glutenFree && !recipe.diets.includes('gluten free')) return false;
      if (preferences.dairyFree && !recipe.diets.includes('dairy free')) return false;
      return true;
    });
  }

  getCommonIngredients() {
    return commonIngredients;
  }

  async searchIngredients(query) {
    if (this.useMockData) {
      return commonIngredients
        .filter(ingredient => 
          ingredient.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 10);
    }

    try {
      const response = await axios.get(`${this.baseURL}/complexSearch`, {
        params: {
          apiKey: this.apiKey,
          query: query,
          type: 'ingredient',
          number: 10
        }
      });
      return response.data.results.map(item => item.name);
    } catch (error) {
      console.error('Error searching ingredients:', error);
      return commonIngredients
        .filter(ingredient => 
          ingredient.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 10);
    }
  }
}

export default new RecipeAPI(); 