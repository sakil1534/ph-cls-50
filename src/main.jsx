import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from './Components/Roots/Roots.jsx';
import Home from './Components/Roots/Home/Home.jsx';
import Register from './Components/Roots/Register/Register.jsx';
import Login from './Components/Roots/Login/Login.jsx';
import Sing from './Components/Roots/Sing.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Roots,
    children:[
      { index: true, Component: Home },
      {path:'register', Component: Register},
      {path:'login',Component:Login},
      {path:'sing', Component:Sing}
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router} />,
  </StrictMode>,
)
