import React from 'react'


import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/public/Home'
import Posts from './pages/public/Posts'
import PostDetailer from './pages/public/PostDetailer'
import AuthLayout from './layouts/AuthLayout'
import Login from './pages/auth/Login'
import AdminLayout from './layouts/AdminLayout'
import Dashbord from './pages/admin/Dashbord'
import AdminPosts from './pages/admin/AdminPosts'
import CreatePost from './pages/admin/CreatePost'
import PageNotFound from './pages/public/PageNotFound'




const routes=createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout/>,
    children:[
      {
        index: true,
        element: <Home/>
      },
      {
        path: "/posts",
        element: <Posts/>
      },
      {
        path: "/post/:id",
        element: <PostDetailer/>
      }
    ]
  },


  {
    path: "/auth",
    element: <AuthLayout/>,
    children: [
      {
        index: true,
        element: <Login/>
      }
    ]
  },


  {
    path: "/admin",
    element: <AdminLayout/>,
    children:[
      {
        index: true,
        element: <Dashbord/>
      },
      {
        path: "/adminPosts",
        element: <AdminPosts/>
      },
      {
        path: "/admin/createPost",
        element: <CreatePost/>
      }
    ]
  },


  {
    path: "*",
    element: <PageNotFound/>
  },

])

function App() {
  return <RouterProvider router={routes}/>
}

export default App