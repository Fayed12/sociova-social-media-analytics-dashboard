// local
import router from "./router/mainRouter"
import ThemeProvider from "./context/themeContext"

// react
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// styles
import './index.css'

// toastify
import { ToastContainer } from "react-toastify"

// react router
import { RouterProvider } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      pauseOnHover />
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
