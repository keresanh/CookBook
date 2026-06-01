/**
 * Main recipe browsing page with search and category filtering.
 * 
 * Features:
 * - Real-time search across recipe titles, descriptions, and ingredients
 * - Filter by category
 * - Empty state message when no recipes match filters
 */

import { useState } from 'react';
import { CookBook } from '../js/LocalStorage';
import { sampleRecipes } from '../js/sampleData';
import RecipeCard from '../components/RecipeCard';

/**
 * Catalogue page with search, filtering, and recipe grid display.
 */
export default function Catalogue() {
  const [recipes] = useState(() => CookBook.StorageManager.getAll(sampleRecipes));
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter recipes by keyword and category
  // Searches title, description, and ingredients for flexibility
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = 
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
      
    const matchesCategory = 
      activeCategory === 'All' || 
      recipe.category.toLowerCase() === activeCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Other'];

  return (
    <section className='section' aria-labelledby="catalogue-heading">
      <div className='catalogue-header'>
        <div className="catalogue-filter-container">
          <h1 id="catalogue-heading" className="catalogue-title">Recipe Catalogue</h1>
          
          <input
            type="search"
            placeholder="Search title, ingredients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="catalogue-search-input"
            aria-label="Search recipes"
          />
        </div>

        <nav aria-label="Category filter">
          <ul className="catalogue-tab-list">
            {categories.map(cat => (
              <li key={cat}>
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={`catalogue-category-btn ${activeCategory === cat ? 'is-active' : ''}`}
                  type="button"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe, i) => (
            <RecipeCard key={i} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="catalogue-empty-state">
          <p className='empty-title'>No recipes found</p>
          <p>Try modifying your search query or choosing another category.</p>
        </div>
      )}
    </section>
  );
}