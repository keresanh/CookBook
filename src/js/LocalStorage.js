/**
 * Manages recipe data persistence using browser LocalStorage.
 * Provides classes and API for CRUD operations on recipe objects.
 *
 * Features:
 * - RecipeItem: Base recipe model with essential properties
 * - DetailedRecipe: Extended recipe model with cooking details
 * - StorageManager: Namespace providing static methods for recipe management
 * - All data is stored as JSON in browser LocalStorage with key 'cookbook_recipes'
 */

/**
 * Represents a basic recipe with essential metadata.
 * Used as a base class for DetailedRecipe.
 */
class RecipeItem {
    constructor({ id, title, description, category, isFavourite = false }) {
        this.id = id || crypto.randomUUID();
        this.title = title || 'Untitled';
        this.description = description || 'No description';
        this.category = category || 'Unspecified';
        this.isFavourite = isFavourite;
    }
}

/**
 * Represents a complete recipe with cooking details.
 */
class DetailedRecipe extends RecipeItem {
    constructor(data) {
        super(data);
        this.calories = Number(data.calories) || 0;
        this.cookingTime = Number(data.cookingTime) || 0;
        this.difficulty = data.difficulty || 'Easy';
        this.ingredients = Array.isArray(data.ingredients) ? data.ingredients : [];
        this.instructions = Array.isArray(data.instructions) ? data.instructions : [];
        this.imageUrl = data.imageUrl || '';
        this.videoUrl = data.videoUrl || '';
        this.rating = Number(data.rating) || 0;
  }
}

// namespace
const CookBook = {};

/**
 * StorageManager provides a static API for managing recipes in LocalStorage.
 * Handles CRUD operations and data validation.
 */
CookBook.StorageManager = class { 
    static KEY = 'cookbook_recipes';

    static getAll() {
        try {
            const data = localStorage.getItem(this.KEY);
            if (!data) {
                localStorage.setItem(this.KEY, JSON.stringify([]));
                return [];
            }
            const parsed = JSON.parse(data);
            return parsed.map(item => new DetailedRecipe(item));
        } catch (e) {
            console.error("Failed to parse recipes from local storage", e);
            return [];
        }
    }

    static saveAll(recipes) {
        localStorage.setItem(this.KEY, JSON.stringify(recipes));
    }

    static getById(id) {
        const recipes = this.getAll();
        return recipes.find(r => r.id === id) || null;
    }

    static add(recipeData) {
        const recipes = this.getAll();
        const newRecipe = new DetailedRecipe(recipeData);
        recipes.push(newRecipe);
        this.saveAll(recipes);
        return newRecipe;
    }

    static update(id, recipeData) {
    const recipes = this.getAll();
    const index = recipes.findIndex(r => r.id === id);
    if (index !== -1) {
      const updated = new DetailedRecipe({ ...recipes[index], ...recipeData, id });
      recipes[index] = updated;
      this.saveAll(recipes);
      return updated;
    }
    return null;
  }

    static delete(id) {
        let recipes = this.getAll();
        recipes = recipes.filter(r => r.id !== id);
        this.saveAll(recipes);
    }

    static toggleFavourite(id) {
        const recipes = this.getAll();
        const index = recipes.findIndex(r => r.id === id);
        if (index !== -1) {
            recipes[index].isFavourite = !recipes[index].isFavourite;
            this.saveAll(recipes);
            return recipes[index];
        }
        return null;
    }

    static updateRating(id, rating) {
        const recipes = this.getAll();
        const index = recipes.findIndex(r => r.id === id);
        if (index !== -1) {
            recipes[index].rating = Number(rating);
            this.saveAll(recipes);
            return recipes[index];
        }
        return null;
  }
}

export { RecipeItem, DetailedRecipe, CookBook };
