import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {CreateBlog,EditBlog,Home,LoginPage,Post,SignupPage} from "./pages";
import {Protect} from "./components"


let router = createBrowserRouter([
  {
    path:'/',
    element: <App/>,
    children:[
      {
        index: true,
        element:<Home/>
      },
      {
        path:'create',
        element: <Protect Authenticate = {true} ><CreateBlog/></Protect>
      },
      {
        path:'post/:slug',
        element: <Post/>
      },
      {
        path:'post/:slug/edit',
        element: <Protect Authenticate = {true} ><EditBlog/></Protect>
      }
    ]
  },
  {
    path:'/login',
    element:<Protect Authenticate = {false} ><LoginPage/></Protect>
  },
  {
    path:'/signup',
    element:<Protect Authenticate = {false} ><SignupPage/></Protect>
  }
])

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
  </Provider>
)
