import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft, Trash2 } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';

const SavedRecipes = () => {
  const { savedRecipes, dispatch } = useRecipe();

  const handleRemoveRecipe = (recipeId) => {
    dispatch({ type: 'REMOVE_SAVED_RECIPE', payload: recipeId });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Saved Recipes
          </h1>
          <p className="text-gray-600">
            Your collection of favorite recipes ({savedRecipes.length})
          </p>
        </div>
        
        <Link
          to="/"
          className="btn-secondary flex items-center space-x-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Search</span>
        </Link>
      </div>

      {/* Saved Recipes Grid */}
      {savedRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedRecipes.map((recipe) => (
            <div key={recipe.id} className="relative group">
              <RecipeCard recipe={recipe} />
              
              {/* Remove Button */}
              <button
                onClick={() => handleRemoveRecipe(recipe.id)}
                className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600 z-10"
                title="Remove from saved"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Heart className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No saved recipes yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start exploring recipes and save your favorites to see them here.
            </p>
            <Link to="/" className="btn-primary">
              Find Recipes
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedRecipes; 