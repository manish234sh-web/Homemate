import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// 1. Ensure this import is here and the path is correct
import { CartProvider } from './context/CartContext.jsx' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 2. Ensure CartProvider wraps the App */}
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
)