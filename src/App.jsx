/**
 * Root application component that sets up routing and theme context.
 * Configures all application routes and page structure.
 *
 * Main routes: Home, Catalogue, Favourites, Recipe Detail, Create, Edit
 */

import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import Favourites from './pages/Favourites';
import RecipeDetail from './pages/RecipeDetail';
import RecipeForm from './pages/RecipeForm';
import { ThemeManager } from './components/ThemeContext';

function App() {
	return (
		<ThemeManager>
			<Router>
				<Layout>
					<Routes>
						<Route path='/' element={ <Home/> } />
						<Route path='/catalogue' element={ <Catalogue/> } />
						<Route path='/favourites' element={ <Favourites/> } />
						<Route path='/recipe/:id' element={ <RecipeDetail/> } />
						<Route path='/recipe/new' element={ <RecipeForm/> } />
						<Route path="/recipe/edit/:id" element={<RecipeForm />} />
					</Routes>
				</Layout>
			</Router>
		</ThemeManager>
	);
};

export default App;
