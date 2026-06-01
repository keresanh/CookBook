/**
 * Displays full recipe details including ingredients, instructions, and video.
 * Allows users to edit, delete, favourite, and rate recipes.
 *
 * Features:
 * - Full recipe information display with image and metadata
 * - Interactive star rating using custom Web Component
 * - Video tutorial player with controls
 * - Difficulty meter visualization using Canvas API
 * - Favourite/unfavourite toggle with persistence
 * - Edit and delete recipe functionality
 */

import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CookBook } from '../js/LocalStorage';
import { sampleRecipes } from '../js/sampleData';
import VideoPlayer from '../components/VideoPlayer';
import DifficultyBar from '../components/DifficultyBar';
import HeartButton from '../components/HeartButton';
import catFish from '../assets/images/cat.png'
import '../components/RatingComp';

/**
 * Page with detailed information about the recipe
 */
export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();  
  const [recipe, setRecipe] = useState(() => {
    const loadedRecipe = CookBook.StorageManager.getById(id);
    if (loadedRecipe) {
      return loadedRecipe;
    }
    // Try searching sampleRecipes as fallback in case it's not saved yet
    const fallback = sampleRecipes.find(r => r.id === id);
    if (fallback) {
      // Initialize storage with sample data and try again
      CookBook.StorageManager.getAll(sampleRecipes);
      return CookBook.StorageManager.getById(id);
    }
    return null;
  });
  const starRatingRef = useRef(null);

  useEffect(() => {
    const element = starRatingRef.current;
    if (!element || !recipe) return;

    /**
     * Handles rating change events from the star-rating Web Component.
     * Persists new rating to LocalStorage and updates component state.
     */
    const handleRatingChange = (e) => {
      const newRating = e.detail.rating;
      CookBook.StorageManager.updateRating(recipe.id, newRating);
      setRecipe(prev =>
        prev ? { ...prev, rating: newRating } : null
      );
    };

    element.addEventListener('rating-change', handleRatingChange);
    return () => {
      element.removeEventListener('rating-change', handleRatingChange);
    };
  }, [recipe]);

  const handleFavouriteToggle = () => {
    if (!recipe) return;
    const updated = CookBook.StorageManager.toggleFavourite(recipe.id);
    if (updated) {
      setRecipe({ ...recipe, isFavourite: updated.isFavourite });
    }
  };

  const handleDelete = () => {
    if (!recipe) return;
    if (window.confirm(`Are you sure you want to delete "${recipe.title}"?`)) {
      CookBook.StorageManager.delete(recipe.id);
      navigate('/catalogue');
    }
  };

  if (!recipe) {
    return (
      <div className='error-container'>
        <h2>Recipe not found</h2>
        <p>The recipe you are looking for does not exist or has been deleted.</p>
        <Link to="/catalogue" className="btn btn-primary err-back-btn">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  return (
    <article className='recipe-detail-container'>
      {/* Navigation bar with back, edit, and delete actions */}
      <div className='detail-action-bar'>
        <Link to="/catalogue" className="btn btn-secondary">
          Back to Catalogue
        </Link>
        <div className='action-buttons-group'>
          <Link to={`/recipe/edit/${recipe.id}`} className="btn btn-outline">
            Edit Recipe
          </Link>
          <button onClick={handleDelete} className="btn btn-danger" type="button">
            Delete
          </button>
        </div>
      </div>

      {/* Hero display card */}
      <section className='recipe-hero-card' aria-labelledby="recipe-title">
        <div className='hero-img-pane'>
          {recipe.imageUrl ? (
            <img src={recipe.imageUrl} alt={recipe.title} className='hero-recipe-img' />
          ) : (
            <div className='hero-img-placeholder'>
              <span>
                <img src={catFish} alt="CatFish" className="hero-image-mini-detail" />
                {recipe.title}
              </span>
            </div>
          )}
        </div>

        <div className='hero-info-pane'>
          <div className='detail-title-row'>
            <div>
              <span className='recipe-detail-category'>
                {recipe.category}
              </span>
              <h1 id="recipe-title" className='recipe-detail-title'>{recipe.title}</h1>
            </div>
            <HeartButton isFavourite={recipe.isFavourite} toggleFavourite={handleFavouriteToggle} />
          </div>

          <p className='recipe-detail-desc'>
            {recipe.description}
          </p>

          {/* Interactive rating component */}
          <div className="star-rating-wrapper">
            <span className='rate-label'>Rate:</span>
            {/* custom Web Component used with ref */}
            <star-rating ref={starRatingRef} value={recipe.rating} aria-label="Recipe star rating" />
          </div>

          <div className='detail-meta-grid'>
            <div className='detail-meta-badge'>
              <div className='meta-label'>Prep Time</div>
              <div className='meta-value'>{recipe.cookingTime} min</div>
            </div>
            <div className='detail-meta-badge'>
              <div className='meta-label'>Energy</div>
              <div className='meta-value'>{recipe.calories} kcal</div>
            </div>
          </div>
          <DifficultyBar difficulty={recipe.difficulty} />
        </div>
      </section>

      {/* Ingredients list & video tutorial */}
      <div className='recipe-split-grid'>
        <section aria-labelledby="ingredients-heading" className='ingredients-section'>
          <h2 id="ingredients-heading" className='detail-section-title '>Ingredients</h2>
          <ul className='ingredients-detail-list'>
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="video-heading" className='video-section'>
          <h2 id="video-heading" className='detail-section-title'>Video Tutorial</h2>
          <VideoPlayer videoUrl={recipe.videoUrl} />
        </section>
      </div>

      {/* Step by step instructions */}
      <section aria-labelledby="instructions-heading" className='instructions-section'>
        <h2 id="instructions-heading" className='instructions-main-title'>Step-by-Step Instructions</h2>
        <ol className='instructions-detail-list'>
          {recipe.instructions.map((inst, i) => (
            <li key={i} className='step-detail-card'>
              <div className='step-card-number'>{i + 1}</div>
              <p className='step-card-text'>{inst}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}