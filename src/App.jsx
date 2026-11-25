import './App.css'
import Home from './components/home/home';
import Products from "./components/products/Products";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from './components/shared/Navbar';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import { Toaster } from 'react-hot-toast';
import React from 'react';
import Cart from './components/cart/Cart';
import LogIn from './components/auth/Login';
import PrivateRouter from './components/PrivateRouter';
import Register from './components/auth/Register';
import Checkout from './components/checkout/Checkout';
function App() {

  return (
    <React.Fragment>
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} /> 
        <Route path='/products' element={<Products />}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
      
        <Route path='/' element={<PrivateRouter />}>
           <Route path='/checkout' element={<Checkout />}/>
        </Route> 
       
        <Route path='/' element={<PrivateRouter publicPage/>}>
            <Route path='/login' element={<LogIn/>}/>
            <Route path='/register' element={<Register/>}/>
        </Route>

        </Routes>
    </Router>
    <Toaster position='bottom-center'/>
  </React.Fragment>
  )
}

export default App
