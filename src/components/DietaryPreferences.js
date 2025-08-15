import React from 'react';
import { useRecipe } from '../context/RecipeContext';
import { 
  Leaf, 
  Wheat, 
  Milk, 
  Nut, 
  Zap, 
  Clock, 
  Dumbbell,
  Vegan
} from 'lucide-react';

const DietaryPreferences = () => {
  const { dietaryPreferences, dispatch } = useRecipe();

  const preferences = [
    {
      key: 'vegetarian',
      label: 'Vegetarian',
      icon: Leaf,
      description: 'No meat or fish'
    },
    {
      key: 'vegan',
      label: 'Vegan',
      icon: Vegan,
      description: 'No animal products'
    },
    {
      key: 'glutenFree',
      label: 'Gluten Free',
      icon: Wheat,
      description: 'No gluten-containing ingredients'
    },
    {
      key: 'dairyFree',
      label: 'Dairy Free',
      icon: Milk,
      description: 'No dairy products'
    },
    {
      key: 'nutFree',
      label: 'Nut Free',
      icon: Nut,
      description: 'No nuts or nut products'
    },
    {
      key: 'lowCarb',
      label: 'Low Carb',
      icon: Zap,
      description: 'Reduced carbohydrate content'
    },
    {
      key: 'quickMeals',
      label: 'Quick Meals',
      icon: Clock,
      description: 'Ready in 30 minutes or less'
    },
    {
      key: 'highProtein',
      label: 'High Protein',
      icon: Dumbbell,
      description: 'High protein content'
    }
  ];

  const handlePreferenceChange = (key, value) => {
    dispatch({
      type: 'SET_DIETARY_PREFERENCES',
      payload: { [key]: value }
    });
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Dietary Preferences & Restrictions
      </h3>
      
      <p className="text-gray-600 mb-6">
        Select your dietary preferences to get personalized recipe recommendations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {preferences.map((pref) => {
          const Icon = pref.icon;
          const isActive = dietaryPreferences[pref.key];
          
          return (
            <button
              key={pref.key}
              onClick={() => handlePreferenceChange(pref.key, !isActive)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                isActive
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  isActive ? 'bg-primary-100' : 'bg-gray-100'
                }`}>
                  <Icon className={`h-5 w-5 ${
                    isActive ? 'text-primary-600' : 'text-gray-500'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${
                    isActive ? 'text-primary-700' : 'text-gray-900'
                  }`}>
                    {pref.label}
                  </div>
                  <div className={`text-sm ${
                    isActive ? 'text-primary-600' : 'text-gray-500'
                  }`}>
                    {pref.description}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="p-1 bg-blue-100 rounded">
            <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-sm text-blue-800">
            <p className="font-medium">Your preferences are automatically saved</p>
            <p className="mt-1">They'll be applied to all recipe searches to help you find the perfect meals.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietaryPreferences; 