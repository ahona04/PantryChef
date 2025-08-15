import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Clock, Users, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';

const RecipeCard = ({ recipe }) => {
  const { savedRecipes, dispatch } = useRecipe();
  
  const isSaved = savedRecipes.some(saved => saved.id === recipe.id);
  
  const handleSaveRecipe = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isSaved) {
      dispatch({ type: 'REMOVE_SAVED_RECIPE', payload: recipe.id });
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

  return (
    <Link to={`/recipe/${recipe.id}`} className="block">
      <div className="card hover:shadow-md transition-shadow duration-200 group">
        {/* Recipe Image */}
        <div className="relative mb-4">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-48 object-cover rounded-lg"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400';
            }}
          />
          
          {/* Match Badge */}
          {recipe.matchPercentage && (
            <div className="absolute top-2 left-2">
              {getMatchBadge(recipe.matchPercentage)}
            </div>
          )}
          
          {/* Save Button */}
          <button
            onClick={handleSaveRecipe}
            className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 ${
              isSaved
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Recipe Info */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
            {recipe.title}
          </h3>
          
          {/* Recipe Stats */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{recipe.readyInMinutes} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{recipe.servings} servings</span>
            </div>
            {recipe.healthScore && (
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>{recipe.healthScore}/100</span>
              </div>
            )}
          </div>

          {/* Cuisine and Diet Tags */}
          <div className="flex flex-wrap gap-2">
            {recipe.cuisines?.slice(0, 2).map((cuisine, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {cuisine}
              </span>
            ))}
            {recipe.diets?.slice(0, 2).map((diet, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
              >
                {diet}
              </span>
            ))}
          </div>

          {/* Missing Ingredients */}
          {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-1">
                Missing: {recipe.missingIngredients.length} ingredient(s)
              </p>
              <div className="flex flex-wrap gap-1">
                {recipe.missingIngredients.slice(0, 3).map((ingredient, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full"
                  >
                    {ingredient}
                  </span>
                ))}
                {recipe.missingIngredients.length > 3 && (
                  <span className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full">
                    +{recipe.missingIngredients.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard; 