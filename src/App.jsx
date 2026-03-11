import { Routes, Route } from 'react-router' 
import { HomePage } from './pages/HomePage'
import { CheckOutPage } from './pages/CheckoutPage';
import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<HomePage/>}></Route>
      <Route path="checkout" element ={<CheckOutPage/>}></Route>
    </Routes>
    
  )
}

export default App
//comment