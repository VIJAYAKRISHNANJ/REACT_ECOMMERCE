import './App.css';
import Home from './pages/Home';
import Header from './components/Header'
import Footer from './components/Footer'
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <div className="app-content">
        <Router>
          <div>
            <Header/>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/product/:id' element={<ProductDetails/>}/>
              <Route path='/cart' element={<Cart/>}/>
            </Routes>
          </div>
        </Router>
      </div>

      <Footer/>

    </div>
  );
}

export default App;
         
