import { Routes, Route } from 'react-router' 
import { HomePage } from './pages/HomePage'
import { CheckOutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { Tracking}  from './pages/Tracking';
import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<HomePage/>}></Route>
      <Route path="checkout" element ={<CheckOutPage/>}></Route>
      <Route path="orders" element ={<OrdersPage/>}></Route>
      <Route path="tracking" element={<Tracking></Tracking>}></Route>
    </Routes>
    
  )
}

export default App
//comment