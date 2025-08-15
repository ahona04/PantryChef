import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  AlertCircle,
  BookOpen,
  Utensils,
  Info
} from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import api from '../services/api';

const RecipeDetail = () => {
  const { id } = useParams();
  const { ingredients, savedRecipes, dispatch } = useRecipe();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isSaved = savedRecipes.some(saved => saved.id === parseInt(id));

  useEffect(() => {
    fetchRecipeDetails();
  }, [id]);

  const fetchRecipeDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      // First check if we have the recipe in search results
      const searchResults = JSON.parse(localStorage.getItem('searchResults') || '[]');
      let foundRecipe = searchResults.find(r => r.id === parseInt(id));

      if (!foundRecipe) {
        // If not in search results, fetch from API
        const recipes = await api.getRecipeDetails([parseInt(id)]);
        foundRecipe = recipes[0];
      }

      if (foundRecipe) {
        // Calculate match percentage
        const availableIngredients = ingredients.map(ing => ing.name.toLowerCase());
        const recipeIngredients = foundRecipe.ingredients.map(ing => ing.name.toLowerCase());
        
        const matchedIngredients = recipeIngredients.filter(ingredient =>
          availableIngredients.some(available => 
            available.includes(ingredient) || ingredient.includes(available)
          )
        );

        const matchPercentage = (matchedIngredients.length / recipeIngredients.length) * 100;
        const missingIngredients = recipeIngredients.filter(ingredient =>
          !matchedIngredients.includes(ingredient)
        );

        setRecipe({
          ...foundRecipe,
          matchPercentage: Math.round(matchPercentage),
          matchedIngredients,
          missingIngredients
        });
      } else {
        setError('Recipe not found');
      }
    } catch (error) {
      console.error('Error fetching recipe details:', error);
      setError('Failed to load recipe details');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecipe = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE_SAVED_RECIPE', payload: parseInt(id) });
    } else {
      dispatch({ type: 'SAVE_RECIPE', payload: recipe });
    }
  };

  const getMatchBadge = (matchPercentage) => {
    if (matchPercentage >= 90) {
      return (
        <div className="badge badge-success">
          <CheckCircle className="h-3 w-3 mr-1" />
          {matchPercentage}% Match
        </div>
      );
    } else if (matchPercentage >= 70) {
      return (
        <div className="badge badge-warning">
          <AlertCircle className="h-3 w-3 mr-1" />
          {matchPercentage}% Match
        </div>
      );
    } else {
      return (
        <div className="badge badge-info">
          {matchPercentage}% Match
        </div>
      );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-lg text-gray-600">Loading recipe...</span>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="p-4 bg-red-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {error || 'Recipe not found'}
          </h3>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to recipes</span>
      </Link>

      {/* Recipe Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recipe Image */}
        <div className="relative">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-96 object-cover rounded-lg"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400';
            }}
          />
          {recipe.matchPercentage && (
            <div className="absolute top-4 left-4">
              {getMatchBadge(recipe.matchPercentage)}
            </div>
          )}
        </div>

        {/* Recipe Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {recipe.title}
            </h1>
            
            {/* Recipe Stats */}
            <div className="flex items-center space-x-6 text-gray-600 mb-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{recipe.readyInMinutes} minutes</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>{recipe.servings} servings</span>
              </div>
              {recipe.healthScore && (
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span>{recipe.healthScore}/100</span>
                </div>
              )}
            </div>

            {/* Cuisine and Diet Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {recipe.cuisines?.map((cuisine, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                >
                  {cuisine}
                </span>
              ))}
              {recipe.diets?.map((diet, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                >
                  {diet}
                </span>
              ))}
            </div>

            {/* Save Button */}
            <button
              onClick={handleSaveRecipe}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isSaved
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save Recipe'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recipe Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ingredients */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Utensils className="h-5 w-5 mr-2" />
              Ingredients
            </h2>
            
            <div className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => {
                const isAvailable = recipe.matchedIngredients?.includes(ingredient.name.toLowerCase());
                return (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-3 rounded-lg border ${
                      isAvailable
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className={`p-1 rounded-full ${
                      isAvailable ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {isAvailable ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        isAvailable ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {ingredient.name}
                      </div>
                      {(ingredient.amount || ingredient.unit) && (
                        <div className="text-sm text-gray-600">
                          {ingredient.amount && `${ingredient.amount}`}
                          {ingredient.amount && ingredient.unit && ' '}
                          {ingredient.unit}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Missing Ingredients Summary */}
            {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <h3 className="font-medium text-yellow-800 mb-2">
                  Missing Ingredients ({recipe.missingIngredients.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.missingIngredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <BookOpen className="h-5 w-5 mr-2" />
              Instructions
            </h2>
            
            <div className="space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className="flex space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      {instruction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nutritional Information */}
          {recipe.nutrition && (
            <div className="card mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Info className="h-5 w-5 mr-2" />
                Nutritional Information
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {recipe.nutrition.calories}
                  </div>
                  <div className="text-sm text-gray-600">Calories</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {recipe.nutrition.protein}g
                  </div>
                  <div className="text-sm text-gray-600">Protein</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {recipe.nutrition.carbs}g
                  </div>
                  <div className="text-sm text-gray-600">Carbs</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {recipe.nutrition.fat}g
                  </div>
                  <div className="text-sm text-gray-600">Fat</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail; 