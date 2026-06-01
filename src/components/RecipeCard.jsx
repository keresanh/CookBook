/**
 * Reusable recipe card component with flip animation and metadata display.
 * Shows recipe summary on front, extended details on back when flipped.
 *
 * Features:
 * - Two-sided flip animation (front: summary, back: quick details)
 * - Favourite toggle 
 * - Quick action buttons (View Full Recipe, Quick Details)
 * - Navigation to full recipe detail page
 * - Displays cooking time and user rating
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeartButton from './HeartButton';
import { CookBook } from '../js/LocalStorage';
import starImg from '../assets/images/star.png';
import timerImg from '../assets/images/timer.png';

/**
 * Recipe card component with flip animation and favourite toggle.
 * Accepts callback prop to notify parent when recipe is unfavourited.
 */
export default function RecipeCard({ recipe, onFavRemoved }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFavourite, setIsFavourite] = useState(recipe?.isFavourite || false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsFavourite(recipe?.isFavourite || false);
  }, [recipe?.isFavourite]);

  if (!recipe) return null;

  /**
   * Toggles card between front and back views.
   */
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNavigateToDetails = () => {
    navigate(`/recipe/${recipe.id}`);
  };

  /**
   * Toggles recipe favourite status in storage.
   * Calls parent callback to update favourites list if recipe is unfavourited.
   */
  const handleFavouriteToggle = () => {
    const updated = CookBook.StorageManager.toggleFavourite(recipe.id);
    if (updated) {
      setIsFavourite(updated.isFavourite);

      if (!updated.isFavourite && onFavRemoved) {
        onFavRemoved(recipe.id);
      }
    }
  };

  return (
    <article className="card-container">
      <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* Front side */}
        <div className="card-front">
          <div className="card-img-wrapper">
            <span className="card-category">{recipe.category}</span>
            {!isFlipped && (
              <div className="card-heart-position">
                <HeartButton isFavourite={isFavourite} toggleFavourite={handleFavouriteToggle} />
              </div>
            )}
            {recipe.imageUrl ? (
              <img src={recipe.imageUrl} alt={recipe.title} className="card-img" />
            ) : (
              <div className="card-img-placeholder">
                <span>{recipe.title}</span>
              </div>
            )}
          </div>

          <div className="card-body">
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
            <div className="card-meta">
              <span className="timer-icon">
                <img src={timerImg} alt="Timer" className="mini-icon" />
                {recipe.cookingTime} mins
              </span>
              <span className="recipe-rating">
                <img src={starImg} alt="Star" className="mini-icon" />
                {recipe.rating || 0}/5
              </span>
            </div>
          </div>

          <div className="card-actions">
            <button
              onClick={handleNavigateToDetails}
              className="btn btn-outline"
              type="button"
            >
              Full Recipe
            </button>
            <button
              onClick={handleFlip}
              className="btn btn-secondary"
              type="button"
            >
              Quick Details
            </button>
          </div>

        </div>
        
        {/* Back side */}
        <div className="card-back"> 
          <div className="back-header">
            <h3>{recipe.title}</h3>
            <span className="back-category">{recipe.category}</span>
          </div>

          <div className="back-stats">
            <div className="stat-item">
              <span className="stat-label">Time</span>
              <span className="stat-value">{recipe.cookingTime}m</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Energy</span>
              <span className="stat-value">{recipe.calories} kcal</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Difficulty</span>
              <span className="stat-value">{recipe.difficulty}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Steps</span>
              <span className="stat-value">{recipe.instructions.length}</span>
            </div>
          </div>

          <div className="back-details">
            <p>Ingredients Snippet:</p>
            <ul>
              {recipe.ingredients.slice(0, 3).map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
              {recipe.ingredients.length > 3 && (
                <li>+ {recipe.ingredients.length - 3} more...</li>
              )}
            </ul>
          </div>

          <button
            onClick={handleFlip}
            className="btn btn-primary btn-back-flip"
            type="button"
          >
            Back
          </button>
        </div>

      </div>
    </article>
  );
}