import React, { createContext, useContext, useReducer, useEffect } from 'react';

const RecipeContext = createContext();

const initialState = {
  ingredients: [],
  dietaryPreferences: {
    vegetarian: false,
    vegan: false,
    glutenFree: false,
    dairyFree: false,
    nutFree: false,
    lowCarb: false,
    quickMeals: false,
    highProtein: false
  },
  savedRecipes: [],
  searchResults: [],
  loading: false,
  error: null
};

const recipeReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_INGREDIENT':
      return {
        ...state,
        ingredients: [...state.ingredients, action.payload]
      };
    
    case 'REMOVE_INGREDIENT':
      return {
        ...state,
        ingredients: state.ingredients.filter(ing => ing.id !== action.payload)
      };
    
    case 'UPDATE_INGREDIENT':
      return {
        ...state,
        ingredients: state.ingredients.map(ing => 
          ing.id === action.payload.id ? { ...ing, ...action.payload } : ing
        )
      };
    
    case 'SET_DIETARY_PREFERENCES':
      return {
        ...state,
        dietaryPreferences: { ...state.dietaryPreferences, ...action.payload }
      };
    
    case 'SAVE_RECIPE':
      return {
        ...state,
        savedRecipes: [...state.savedRecipes, action.payload]
      };
    
    case 'REMOVE_SAVED_RECIPE':
      return {
        ...state,
        savedRecipes: state.savedRecipes.filter(recipe => recipe.id !== action.payload)
      };
    
    case 'SET_SEARCH_RESULTS':
      return {
        ...state,
        searchResults: action.payload,
        loading: false
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    case 'LOAD_FROM_STORAGE':
      return {
        ...state,
        ...action.payload
      };
    
    default:
      return state;
  }
};

export const RecipeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(recipeReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('pantryChefData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: parsedData });
      } catch (error) {
        console.error('Error loading data from localStorage:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    const dataToSave = {
      ingredients: state.ingredients,
      dietaryPreferences: state.dietaryPreferences,
      savedRecipes: state.savedRecipes
    };
    localStorage.setItem('pantryChefData', JSON.stringify(dataToSave));
  }, [state.ingredients, state.dietaryPreferences, state.savedRecipes]);

  const value = {
    ...state,
    dispatch
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipe = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipe must be used within a RecipeProvider');
  }
  return context;
}; 