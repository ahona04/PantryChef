import React, { useState, useEffect } from 'react';
import { Search, Filter, Loader2 } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import IngredientInput from '../components/IngredientInput';
import DietaryPreferences from '../components/DietaryPreferences';
import RecipeCard from '../components/RecipeCard';
import api from '../services/api';

const Home = () => {
  const { 
    ingredients, 
    dietaryPreferences, 
    searchResults, 
    loading, 
    error, 
    dispatch 
  } = useRecipe();
  
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('match');
  const [filterTime, setFilterTime] = useState('all');

  useEffect(() => {
    if (ingredients.length > 0) {
      searchRecipes();
    } else {
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: [] });
    }
  }, [ingredients, dietaryPreferences]);

  const searchRecipes = async () => {
    if (ingredients.length === 0) return;

    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });

    try {
      const results = await api.searchRecipes(ingredients, dietaryPreferences);
      dispatch({ type: 'SET_SEARCH_RESULTS', payload: results });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch recipes. Please try again.' });
    }
  };

  const getFilteredAndSortedRecipes = () => {
    let filtered = [...searchResults];

    // Filter by time
    if (filterTime !== 'all') {
      const timeLimit = parseInt(filterTime);
      filtered = filtered.filter(recipe => recipe.readyInMinutes <= timeLimit);
    }

    // Sort recipes
    switch (sortBy) {
      case 'match':
        filtered.sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0));
        break;
      case 'time':
        filtered.sort((a, b) => a.readyInMinutes - b.readyInMinutes);
        break;
      case 'health':
        filtered.sort((a, b) => (b.healthScore || 0) - (a.healthScore || 0));
        break;
      default:
        break;
    }

    return filtered;
  };

  const filteredRecipes = getFilteredAndSortedRecipes();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Cook with what you have
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Transform your pantry ingredients into delicious meals. 
          No more wondering what to cook or unnecessary grocery trips.
        </p>
      </div>

      {/* Ingredient Input */}
      <IngredientInput />

      {/* Dietary Preferences */}
      <DietaryPreferences />

      {/* Recipe Search Results */}
      {ingredients.length > 0 && (
        <div className="space-y-6">
          {/* Search Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Recipe Suggestions
              </h2>
              <p className="text-gray-600">
                Found {filteredRecipes.length} recipes based on your {ingredients.length} ingredients
              </p>
            </div>

            {/* Filters and Sort */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary flex items-center space-x-2"
              >
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field w-auto"
              >
                <option value="match">Sort by Match</option>
                <option value="time">Sort by Time</option>
                <option value="health">Sort by Health Score</option>
              </select>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Time
                  </label>
                  <select
                    value={filterTime}
                    onChange={(e) => setFilterTime(e.target.value)}
                    className="input-field"
                  >
                    <option value="all">Any time</option>
                    <option value="15">15 minutes or less</option>
                    <option value="30">30 minutes or less</option>
                    <option value="45">45 minutes or less</option>
                    <option value="60">1 hour or less</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600 mr-3" />
              <span className="text-lg text-gray-600">Finding perfect recipes...</span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="card bg-red-50 border-red-200">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-red-800 font-medium">Error</p>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Recipe Grid */}
          {!loading && !error && filteredRecipes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && !error && filteredRecipes.length === 0 && searchResults.length === 0 && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No recipes found
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adding more ingredients or adjusting your dietary preferences to find more recipes.
                </p>
                <button
                  onClick={() => setShowFilters(true)}
                  className="btn-primary"
                >
                  Adjust Filters
                </button>
              </div>
            </div>
          )}

          {/* No Results After Filtering */}
          {!loading && !error && filteredRecipes.length === 0 && searchResults.length > 0 && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Filter className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No recipes match your filters
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters to see more recipe options.
                </p>
                <button
                  onClick={() => {
                    setFilterTime('all');
                    setShowFilters(false);
                  }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Empty State */}
      {ingredients.length === 0 && (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="p-4 bg-primary-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Start by adding ingredients
            </h3>
            <p className="text-gray-600">
              Add the ingredients you have in your pantry to discover delicious recipes you can make right now.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home; 