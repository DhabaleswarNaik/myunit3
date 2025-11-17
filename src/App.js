
import './App.css';
import { Routes, Route,Navigate } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import { Navbar } from './Components/Navbar';
import { ErrorPage } from './Components/ErrorPage';

function App() {
  return (
    <div className="App">
      <Navbar/>
    <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Navigate to='/about'/>}/>
      <Route path='*' element={<ErrorPage/>}/>
    </Routes>
    </div>
  );
}

export default App;
