
import './App.css';
import { Routes, Route,Navigate } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import { Navbar } from './Components/Navbar';
import { ErrorPage } from './Components/ErrorPage';
import Product from './Components/Product';
import ProductDetails from './Components/ProductDetails';
import Search from './Components/Search';
import Booking from './Components/Booking';
import Gadgets from './Components/Gadgets';
import Fashion from './Components/Fashion';
import Categories from './Components/Categories';

function App() {
  return (
    <div className="App">
      <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Navigate to='/about'/>}/>
      <Route path='/products' element={<Product/>}/>
      <Route path='/products/:id' element={<About/>}/>
      <Route path='/products/:id/:name' element={<ProductDetails/>}/>
      <Route path='/search' element={<Search/>}/>
      <Route path='*' element={<ErrorPage/>}/>
      <Route path='/booking' element={<Booking/>}/>
      <Route path='/categories' element={<Categories/>}>
        <Route path='gadgets' element={<Gadgets/>}></Route>
        <Route path='fashion' element={<Fashion/>}></Route>
      </Route>
    </Routes>
    </div>
  );
}

export default App;
