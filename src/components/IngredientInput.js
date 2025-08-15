import React, { useState, useEffect, useRef } from 'react';
import { Plus, X, Search } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import api from '../services/api';

const IngredientInput = () => {
  const { ingredients, dispatch } = useRecipe();
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const units = [
    'g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'cups', 'piece', 'pieces',
    'slice', 'slices', 'clove', 'cloves', 'bunch', 'bunches', 'can', 'cans',
    'jar', 'jars', 'pack', 'packs', 'large', 'medium', 'small'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (inputValue.length >= 2) {
        try {
          const results = await api.searchIngredients(inputValue);
          setSuggestions(results);
          setShowSuggestions(true);
          setSelectedSuggestion(-1);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [inputValue]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedSuggestion(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedSuggestion(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedSuggestion >= 0) {
        selectSuggestion(suggestions[selectedSuggestion]);
      } else if (inputValue.trim()) {
        addIngredient(inputValue.trim());
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setSelectedSuggestion(-1);
    }
  };

  const selectSuggestion = (suggestion) => {
    setInputValue(suggestion);
    setShowSuggestions(false);
    setSelectedSuggestion(-1);
    inputRef.current?.focus();
  };

  const addIngredient = (name) => {
    if (!name.trim()) return;

    // Check if ingredient already exists
    const exists = ingredients.some(ing => 
      ing.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      setInputValue('');
      setQuantity('');
      setUnit('');
      return;
    }

    const newIngredient = {
      id: Date.now(),
      name: name.trim(),
      quantity: quantity ? parseFloat(quantity) : null,
      unit: unit || null
    };

    dispatch({ type: 'ADD_INGREDIENT', payload: newIngredient });
    setInputValue('');
    setQuantity('');
    setUnit('');
    setShowSuggestions(false);
  };

  const removeIngredient = (id) => {
    dispatch({ type: 'REMOVE_INGREDIENT', payload: id });
  };

  const updateIngredient = (id, updates) => {
    dispatch({ type: 'UPDATE_INGREDIENT', payload: { id, ...updates } });
  };

  return (
    <div className="space-y-4">
      {/* Input Section */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Add Ingredients to Your Pantry
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Ingredient Name */}
          <div className="md:col-span-2 relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Search for ingredients..."
                className="input-field pl-10"
                autoComplete="off"
              />
            </div>
            
            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div
                ref={suggestionsRef}
                className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
              >
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => selectSuggestion(suggestion)}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none ${
                      index === selectedSuggestion ? 'bg-gray-100' : ''
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quantity */}
          <div>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Amount"
              className="input-field"
              min="0"
              step="0.1"
            />
          </div>

          {/* Unit */}
          <div>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="input-field"
            >
              <option value="">Unit</option>
              {units.map(unitOption => (
                <option key={unitOption} value={unitOption}>
                  {unitOption}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={() => addIngredient(inputValue)}
          disabled={!inputValue.trim()}
          className="mt-3 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Ingredient
        </button>
      </div>

      {/* Ingredients List */}
      {ingredients.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Your Pantry ({ingredients.length} items)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ingredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">
                    {ingredient.name}
                  </div>
                  {(ingredient.quantity || ingredient.unit) && (
                    <div className="text-sm text-gray-500">
                      {ingredient.quantity && `${ingredient.quantity}`}
                      {ingredient.quantity && ingredient.unit && ' '}
                      {ingredient.unit}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => removeIngredient(ingredient.id)}
                  className="ml-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                  title="Remove ingredient"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientInput; 