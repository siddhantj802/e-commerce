import { useEffect, useState,lazy,Suspense,useContext } from 'react'
import { Spinner } from "@/components/ui/spinner"
import {BrowserRouter,Routes,Route } from 'react-router-dom'
import NavBar from './components/NavBar';
import Cart from './components/Cart';
const HomePage = lazy(()=> import('./components/HomePage'));
import ProductPagination from './components/ProductPagination'
import {productDataContext}  from './features/dataFetching/productDataContext';
import LoginPage from './components/LoginPage'
function App() {
  
  const {products} = useContext(productDataContext)
  let homeLoaded = products.length === 0? false:true;
  return (
    
    <BrowserRouter>
      <Routes>
        <Route element=
        {<NavBar/>}>
        <Route path="/" element={
          <><Suspense fallback={<div className="flex items-center justify-center gap-8 mt-[10vh]">
          <Spinner className="size-16 items-center" /></div>}>
          <HomePage/></Suspense>
          { homeLoaded && ( <ProductPagination/>)}
          </>
        }/>
        <Route path="/cart" element={<Cart/>}/>
      </Route>
      <Route path="/login" element={<LoginPage/>}  />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App

//Mistakes
// 1. Intialized the useState as array and saving object in it.
// 2. 