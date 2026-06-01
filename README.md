# CookBook Web Application

---

## Project Description

**CookBook SPA** is a Single Page Application that serves as a personal digital cookbook.
The goal of the project is to create a convenient tool for browsing, searching, creating, and
managing recipes without requiring user registration.
The application will be developed using HTML5, CSS3, and JavaScript + React on Vite, applying modern
approaches to UI design and data handling.

---

## Project Goal

The goal of CookBook is to provide a fast, self-contained recipe management tool that is fully functional without an internet connection. The app solves the problem of needing a personal recipe library that is always available, easy to extend, and requires no server infrastructure.

---


## Application Structure
The project includes the following:
* Home Page
* Search bar 
* Recipe Catalogue Page with display of all recipes
* Filtering by categories (breakfast, lunch, dessert, etc.)
* Ability to create, update and delete recipes
* Per recipe page details containing:
    * Recipe image
    * Title
    * Description
    * Calories
    * Cooking time
    * Difficulty level
    * Category
    * Ingredients list
    * Step-by-step instructions
    * Cooking video
* Favourites Page - saved recipes
* Available even in offine mode
* Ability to upload images

---

## Core Features
* Search and filtering of recipes
* Create, update, and delete recipes
* Add recipes to favorites (with animation and sound)
* Theme switching (light/dark)
* Image upload (File API)
* Data storage in LocalStorage
* Offine support

### Recipe Catalogue
The `/catalogue` route renders a responsive grid of recipe cards loaded from LocalStorage. Each card uses a flip animation — the front shows the recipe title, image, description, cooking time, and rating; flipping it reveals a quick-details panel with calories, difficulty, step count, and an ingredient snippet.

### Recipe Details Page
The `/recipe/:id` route displays the full recipe: hero image (or placeholder), category badge, prep time, calorie count, a Canvas-based difficulty gauge, an ingredient list, step-by-step numbered instructions, and an embedded video tutorial player.

### Create Recipe
The `/recipe/new` route provides a validated form for authoring a new recipe. Fields include title, description, category, difficulty, prep time, calories, ingredients (one per line), instructions (one per line), a video URL, and an image upload. On submission a new `DetailedRecipe` object is persisted to LocalStorage and the user is redirected to the new recipe's detail page.

### Edit Recipe
The `/recipe/edit/:id` route reuses the same `RecipeForm` component in edit mode. Existing values are pre-populated; saving merges the changes back into LocalStorage and redirects to the detail view.

### Delete Recipe
A **Delete** button on the recipe detail page triggers a confirmation dialog and, on confirmation, removes the recipe from LocalStorage and navigates back to the catalogue.

### Favourite Recipes
Any recipe can be marked as a favourite using the animated heart button. Favourites are stored as the `isFavourite` boolean on each recipe object in LocalStorage. The `/favourites` route lists all favourited recipes, and unfavouriting a recipe removes it from that list in real time. Up to four favourites are also featured on the home page.

### Recipe Rating System
The detail page includes a custom `<star-rating>` Web Component (Shadow DOM, 5 stars). User ratings are saved and updated instantly. Hover previews show which stars will be highlighted before clicking.

### Search and Filtering
The catalogue page provides a real-time text search input and a category tab bar. Search runs across recipe titles, descriptions, and individual ingredients simultaneously. Filtering by category and keyword can be combined. An empty-state message is shown when no recipes match.

### Image Upload
The recipe form supports uploading a local image file. The selected image is processed using the FileReader API, stored together with the recipe data in LocalStorage, and displayed on both the recipe card and detail page. A preview with a remove button is shown immediately after selection.

### Video Support
Each recipe can store a direct `.mp4` URL. The detail page renders a custom video player (`VideoPlayer` component) with play/pause, seek bar, mute/unmute, time display, and fullscreen controls built using the HTML5 `<video>` element and the Fullscreen API. A fallback message is shown when no URL is provided.

### Dark / Light Theme Switcher
A theme toggle button in the header switches between light and dark modes.The selected theme is applied across the entire application.y the correct palette. 

### Offline Mode Support
The app registers a PWA service worker via `vite-plugin-pwa` (autoUpdate mode). An "offline" banner appears immediately when connectivity is lost; an "online" banner auto-dismisses after 3 seconds when connectivity is restored.

### LocalStorage Data Persistence
All recipe data — including ratings, favourite flags, and uploaded images — is stored under the key `cookbook_recipes` in LocalStorage as a JSON array. On first load, the app detects an empty store and seeds it with the sample recipes from `sampleData.js`.

---

## User Workflow

1. **Open the application** — The home page displays a hero section, category shortcuts, and a "Featured Favourites" section with up to four saved recipes. Sample recipes are added automatically on first launch.

2. **Browse recipes** — Open the Catalogue page to view all recipes. Use the search bar to find recipes by title, description, or ingredient, and filter them by category.

3. **View recipe details** — Click **Full Recipe** on a recipe card to open its detail page with the image, recipe information, difficulty level, ingredients, instructions, and video. Click **Quick Details** to flip the card and view a summary.

4. **Create a recipe** — Click **Add Recipe** in the header or **Create Recipe** on the home page. Fill out the form, upload an image, optionally add a video link, and click **Create Recipe** to save it.

5. **Edit existing recipes** — From a recipe's detail page, click **Edit Recipe**. The same form opens pre-populated with the existing values. Make changes and click **Save Changes**.

6. **Add recipes to favourites** — Click the heart icon on a recipe card or detail page to add or remove a recipe from favourites. Favourite recipes appear on the home page and in the Favourites page.

7. **Rate recipes** — Select a rating from one to five stars on the detail page. The rating is saved automatically and updated immediately.

8. **Delete recipes** — On the detail page, click **Delete**. A confirmation dialog is displayed; confirming removes the recipe from LocalStorage and redirects to the catalogue.

---

## Installation

### Steps

```bash
# 1. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` by default.

---

## AI Usage

AI was used to generate the sample recipe data in `sampleData.js` for demonstration purposes.

AI was also used as a reference when calculating angles and positioning elements for the Canvas-based difficulty meter in the `DifficultyBar` component.

---
