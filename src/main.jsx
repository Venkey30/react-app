import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Home.jsx';
import Aboutus from './Aboutus.jsx';
import Courses from './Courses.jsx';
import Contactus from './Contactus.jsx';
import CategoryProducts from './CategoryProducts.jsx';
import Login from './features/users/Login.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:[
        {
    path: "/home",
    element: <Home> </Home>,
  },
  {
    path:"/aboutus",
    element:<Aboutus></Aboutus>,
  },
  {
    path:"/courses",
    element:<Courses></Courses>,
  },

  {
    path:"/contactus",
    element:<Contactus></Contactus>,
  },
  {
    path: "/category/:cslug",
    element: <CategoryProducts></CategoryProducts>,
  }
    ],
  },
  {
      path:"/login",
      element:<Login></Login>
      
    }
  /* {
    path: "/home",
    element: <Home> </Home>,
  },
  {
    path:"/aboutus",
    element:<Aboutus></Aboutus>,
  },
  {
    path:"/courses",
    element:<Courses></Courses>,
  },

  {
    path:"/contactus",
    element:<Contactus></Contactus>,
  } */
]);

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}></RouterProvider>

);
