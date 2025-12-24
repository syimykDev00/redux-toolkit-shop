import React from 'react';
import Header from './components/header/header'
import Footer from './components/footer/footer';
import {Routes, Route} from 'react-router-dom';
import Product from './page/product/product'
import Favorite from './page/favorite/favorite';
import Basket from "./page/basket/basket";

const App = () => {
  return (
      <>
          <Header/>
          <Routes>
              <Route path={'/'} element={<Product/>}/>
              <Route path={'/favorite'} element={<Favorite/>}/>
              <Route path={'/basket'} element={<Basket/>}/>
          </Routes>
          <Footer/>
      </>
  )
}
export default App;

