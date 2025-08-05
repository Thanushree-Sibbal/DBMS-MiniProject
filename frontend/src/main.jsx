import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css';
import App from './App.jsx'
import Home from './pages/Home/Home.jsx' 
import ErrorPage from './components/ErrorPage.jsx'
import CategoryPage from './pages/category/CategoryPage.jsx';
import Search from './pages/Search.jsx';


import {
  createBrowserRouter, 
  RouterProvider,
} from "react-router-dom"
import SingleProducts from './pages/products/SingleProducts.jsx';
import Recipes from './pages/products/Recipes.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/categories/:category",
        element: <CategoryPage/>
      },
      {
        path: "/search",
        element: <Search/>
      },
      {
        
        path: "/items/:id",
        element: <SingleProducts />,
        loader: ({ params }) => fetch(`http://localhost:5000/api/items/${params.id}`)
      },
      {
        path: "/recipes",
        element: <Recipes/>,
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
)
