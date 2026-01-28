import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import { Link } from 'react-router-dom'
import Dashboard from './pages/dashboard.jsx'
import { Toaster } from 'react-hot-toast'
import Connexion from './pages/connexion.jsx'
import Inscription from './pages/inscription.jsx'
import { Outlet } from 'react-router-dom'
import Protege from './Protege.jsx'
import { QueryClient , QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()
const route=createBrowserRouter([
  {
    path:'/connexion',
    element:<Connexion/>
    //errorElement:<PageErreur/>,
  },
 
  {
    path:'/',
    element:(
      <>
       <Dashboard/> 
      </>
      
    )
  },
 
  {
    path:'/inscription',
    element:<Inscription/>
  }
])
createRoot(document.getElementById('root')).render(
 

  <StrictMode>
  <QueryClientProvider client={queryClient}>
  <Toaster position="top-center" reverseOrder={false} />
  <RouterProvider router={route}/>
  </QueryClientProvider>
  </StrictMode>
  
)
