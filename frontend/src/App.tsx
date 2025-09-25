import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import {Bounce, ToastContainer} from 'react-toastify'
import { RecoilRoot } from 'recoil';
function App() {
  const appRouter = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/register', element: <Signup /> },
    { path: '/login', element: <Login /> },
    
    { path: '*', element: <Home /> },
  ])
  return (
    <RecoilRoot>
    <>
      <RouterProvider router={appRouter} />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      
    </>
    </RecoilRoot>
  )
}

export default App
