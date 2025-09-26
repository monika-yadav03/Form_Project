
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import {createBrowserRouter, RouterProvider} from 'react-router'
import Loginform from './assets/components/login.jsx'
import UserDetail from './assets/components/userDetail.jsx'
import Signup from './assets/components/signup.jsx'
const router = createBrowserRouter([
    {path:"/", element:<Signup/>},
    {path:'/login', element:<Loginform/>},
    {path:'userdetail', element:<UserDetail/>}
])
createRoot(document.getElementById('root')).render(
        <RouterProvider  router={router}>
            <App/>
        </RouterProvider>    
)
