/**
 * Component for creating new recipes and editing existing ones.
 * Provides form validation, image upload, and recipe saving.
 *
 * Features:
 * - Loads existing recipe data in edit mode
 * - Validates all form fields before submission
 * - Uploads images using FileReader API 
 * - Saves recipes to LocalStorage
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CookBook } from '../js/LocalStorage';
import Img from '../assets/images/image.png';

/**
 * Form for creating and editing recipes.
 */
export default function RecipeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [recipe, setRecipe] = useState(null);

   useEffect(() => {
    if (!isEditMode) {
      setRecipe(null);
      return;
    }

    const loadedRecipe = CookBook.StorageManager.getById(id);

    if (!loadedRecipe) {
      navigate('/catalogue');
      return;
    }

    setRecipe(loadedRecipe);
  }, [id, isEditMode, navigate]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Breakfast');
  const [calories, setCalories] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [ingredientsText, setIngredientsText] = useState('');
  const [instructionsText, setInstructionsText] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Populate form fields when editing an existing recipe
  useEffect(() => {
    if (!recipe) return;

    setTitle(recipe.title || '');
    setDescription(recipe.description || '');
    setCategory(recipe.category || 'Breakfast');
    setCalories(recipe.calories?.toString() || '');
    setCookingTime(recipe.cookingTime?.toString() || '');
    setDifficulty(recipe.difficulty || 'Easy');
    setIngredientsText(recipe.ingredients?.join('\n') || '');
    setInstructionsText(recipe.instructions?.join('\n') || '');
    setVideoUrl(recipe.videoUrl || '');
    setImageUrl(recipe.imageUrl || '');
  }, [recipe]);

  /**
   * Handles image file selection and preview.
   * Uses the FileReader API to load the selected image.
   * Validates the file type before displaying it.
   */
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageUrl(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Converting multi-line text into clean arrays
    // Removes spaces and filters out empty lines
    const ingredients = ingredientsText
      .split('\n')
      .map(item => item.trim())
      .filter(item => item !== '');

    const instructions = instructionsText
      .split('\n')
      .map(item => item.trim())
      .filter(item => item !== '');

    if (ingredients.length === 0) {
      alert('Please add at least one valid ingredient.');
      return;
    }
    if (instructions.length === 0) {
      alert('Please add at least one valid step in instructions.');
      return;
    }

    const recipeData = {
      title,
      description,
      category,
      calories: Number(calories),
      cookingTime: Number(cookingTime),
      difficulty,
      ingredients,
      instructions,
      videoUrl,
      imageUrl
    };

    if (isEditMode) {
      CookBook.StorageManager.update(id, recipeData);
      navigate(`/recipe/${id}`);
    } else {
      const newRecipe = CookBook.StorageManager.add(recipeData);
      navigate(`/recipe/${newRecipe.id}`);
    }
  };

  return (
    <section aria-labelledby="form-heading" className='recipe-form-section'>
      <h1 id="form-heading" className='form-main-title'>
        {isEditMode ? 'Edit Recipe' : 'Create New Recipe'}
      </h1>

      <form onSubmit={handleSubmit} noValidate={false} className='recipe-main-form'>
        {/* Title field with autofocus */}
        <div className="form-group">
          <label htmlFor="recipe-title-input">Recipe Title *</label>
          <input
            id="recipe-title-input"
            type="text"
            required
            placeholder="e.g. Earthy Herb Risotto"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </div>

        {/* Short description */}
        <div className="form-group">
          <label htmlFor="recipe-desc-input">Short Description *</label>
          <textarea
            id="recipe-desc-input"
            required
            placeholder="A brief description of this recipe..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className='form-row-grid'>
          {/* Category dropdown */}
          <div className="form-group">
            <label htmlFor="recipe-category-select">Category</label>
            <select
              id="recipe-category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Dessert">Dessert</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Difficulty dropdown */}
          <div className="form-group">
            <label htmlFor="recipe-difficulty-select">Difficulty</label>
            <select
              id="recipe-difficulty-select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        <div className='form-row-grid'>
          {/* Prep time (number input with validation) */}
          <div className="form-group">
            <label htmlFor="recipe-time-input">Prep Time (minutes) *</label>
            <input
              id="recipe-time-input"
              type="number"
              required
              min="1"
              placeholder="e.g. 30"
              value={cookingTime}
              onChange={(e) => setCookingTime(e.target.value)}
            />
          </div>

          {/* Calories (number input with validation) */}
          <div className="form-group">
            <label htmlFor="recipe-calories-input">Calories (kcal) *</label>
            <input
              id="recipe-calories-input"
              type="number"
              required
              min="1"
              placeholder="e.g. 450"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
          </div>
        </div>

        {/* Video link */}
        <div className="form-group">
          <label htmlFor="recipe-video-input">Video Tutorial Link (Direct .mp4 URL)</label>
          <input
            id="recipe-video-input"
            type="text"
            placeholder="e.g. https://files.catbox.moe/hxflma.mp4"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
          />
        </div>

        {/* File upload (file API integration) */}
        <div className="form-group">
          <label>Recipe Image</label>
          <div className="file-upload-container">
            {imageUrl ? (
              <div className="file-preview">
                <img src={imageUrl} alt="Uploaded Recipe Preview" />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="remove-preview-btn"
                  title="Remove image"
                >
                  ✕
                </button>
              </div>
            ) : (
              <label className="file-dropzone" htmlFor="recipe-image-file">      
                <img src={Img} alt="Image" className="upload-icon" />
                <div className="upload-text">Click to upload recipe image</div>
                <input
                  id="recipe-image-file"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>
            )}
          </div>
        </div>

        {/* Ingredients textarea */}
        <div className="form-group">
          <label htmlFor="recipe-ingredients-input">Ingredients (One per line) *</label>
          <textarea
            id="recipe-ingredients-input"
            required
            placeholder="e.g.&#10;1 cup rice&#10;2 cups water&#10;1 pinch salt"
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
            className='lines-textarea'
          />
        </div>

        {/* Instructions textarea */}
        <div className="form-group">
          <label htmlFor="recipe-instructions-input">Instructions (One step per line) *</label>
          <textarea
            id="recipe-instructions-input"
            required
            placeholder="e.g.&#10;Boil water.&#10;Add rice and salt.&#10;Simmer for 15 minutes."
            value={instructionsText}
            onChange={(e) => setInstructionsText(e.target.value)}
            className='lines-textarea'
          />
        </div>

        {/* Action buttons */}
        <div className='form-actions-footer'>
          <Link to={isEditMode ? `/recipe/${id}` : '/catalogue'} className="btn btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary">
            {isEditMode ? 'Save Changes' : 'Create Recipe'}
          </button>
        </div>
      </form>
    </section>
  );
}
