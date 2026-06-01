/**
 * Landing page that displays welcome message, category shortcuts, and featured favourites.
 * Initializes sample data on first load if storage is empty.
 *
 * Features:
 * - Hero section with app introduction
 * - Category shortcut cards linking to filtered catalogue
 * - Featured favourites section showing up to 4 saved recipes
 */

import { useState } from 'react'
import { Link } from 'react-router-dom';
import { CookBook } from '../js/LocalStorage';
import { sampleRecipes } from '../js/sampleData';
import heroImg from '../assets/images/cooking_cat.png';
import breakfastImg from '../assets/images/breakfast.png';
import lunchImg from '../assets/images/lunch.png';
import dinnerImg from '../assets/images/dinner.png';
import dessertImg from '../assets/images/dessert.png';
import starImg from '../assets/images/star.png';

const categoryIcons = {
  Breakfast: breakfastImg,
  Lunch: lunchImg,
  Dinner: dinnerImg,
  Dessert: dessertImg,
};

const sampleCategories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert'];

/**
 * Home page component displaying welcome, categories, and featured recipes.
 */
export default function Home() {
  const [favourites] = useState(() => { 
    let recipes = CookBook.StorageManager.getAll();
    if (recipes.length == 0) {
      CookBook.StorageManager.saveAll(sampleRecipes);
      recipes = CookBook.StorageManager.getAll();
    }
    return recipes.filter(r => r.isFavourite);
  }); 

  return (
    <div> 
      {/* Welcome panel */}
      <section className="hero-section" aria-labelledby="welcome-heading" >
        <img src={heroImg} alt="Cookbook logo" className="hero-image" />
        <h1 id="welcome-heading" style={{ fontSize: '2.8rem', margin: '0.5rem 0 1rem 0' }} >Welcome to CookBook!</h1>
        <p className="hero-description">
          Your personal digital cookbook. All of your favourite recipes in one place.
          Functional even offline.
        </p>
        <div className="hero-actions">
          <Link to="/catalogue" className="btn btn-primary">
            Explore Catalogue
          </Link>
          <Link to="/recipe/new" className="btn btn-outline">
            Create Recipe
          </Link>
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="categories-section" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="categories-title">Meal Categories</h2>
        <div className="categories-grid">
          {sampleCategories.map(cat => (
            <Link
              key={cat}
              to="/catalogue"
              className="category-card"
            >
              <img
                src={categoryIcons[cat]}
                alt={`${cat} category icon`}
                className="hero-image"
              />
              <span className="category-name">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Favourites list */}
      <section aria-labelledby="favourites-heading">
        <h2 id="favourites-heading" className="favourites-title">
          Featured Favourites
        </h2>
        {favourites.length > 0 ? (
          <div className="favourites-grid">
            {favourites.slice(0, 4).map((recipe, i) => (
              <div key={i} className="recipe-card">
                <div className="recipe-card-header">
                  <span className="category-badge">{recipe.category}</span>
                  <span className="recipe-rating">
                    <img src={starImg} alt="Star" className="mini-icon" />
                    {recipe.rating || 0}/5
                  </span>
                </div>
                <h3 className="recipe-title">{recipe.title}</h3>
                <p className="recipe-description">
                  {recipe.description}
                </p>
                <Link to={`/recipe/${recipe.id}`} className="btn btn-outline recipe-link">
                  View Recipe
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-favourites">
            <p>No favourite recipes yet.</p>
            <Link to="/catalogue" className="empty-favourites-link">
              Browse the catalog to add some!
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
