/**
 * Displays user-marked favourite recipes with option to remove them.
 *
 * Features:
 * - Filters and displays only recipes marked as favourite
 * - Removes recipe from view when unfavourited
 * - Empty state with guidance on how to save favourites
 */

import { useState } from 'react';
import { CookBook } from '../js/LocalStorage';
import { sampleRecipes } from '../js/sampleData';
import RecipeCard from '../components/RecipeCard';
import favouriteImg from '../assets/images/favourite.png';

/**
 * Favourites page displaying user-saved recipes.
 */
export default function Favourites() {
  const [favourites, setFavourites] = useState(() => {
  const loadedRecipes = CookBook.StorageManager.getAll(sampleRecipes);
  return loadedRecipes.filter(r => r.isFavourite);
});

/**
 * Handles removal of a recipe from the favourites view.
 * Triggered when user unfavourites a recipe from the card.
 */
const handleRemoveFavourite = (recipeId) => {
  setFavourites(prev =>
    prev.filter(recipe => recipe.id !== recipeId)
  );
};

  return (
    <section className="favs-section" aria-labelledby="favs-heading">
      <div className="favs-header">
        <h1 id="favs-heading" className="favs-title">Saved Favourites</h1>
        <p className="favs-subtitle">
          Your handpicked selection of delicious recipes, stored safely in your browser.
        </p>
      </div>

      {favourites.length > 0 ? (
        <div className="recipe-grid">
          {favourites.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe}  onFavRemoved={handleRemoveFavourite}/>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <img src={favouriteImg} alt="Favourite" className="favourite-icon" />
          <p className="favs-empty-title">No favourites yet</p>
          <p className="favs-empty-text">Click the heart icon on any recipe to save it here for quick access.</p>
        </div>
      )}
    </section>
  );
}