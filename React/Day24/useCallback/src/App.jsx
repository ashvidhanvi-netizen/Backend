import {useEffect, useState} form 'react';
import  navbar from "./components/navbar";
import Product from "./components/Products";
import cart from "./components/Carts"


const App = () => {
   
  const [products, SetProducts] = useState();
  const [theme, SetTheme]= useState ();
  const [carts, SetCarts] = useState ([]);

  useEffect (()={const fetchData = async ()=>{
    const res = await fetch ("https://dummyjson.com/products")
    const result = await res.Json();
    setProducts(result.Products);
  };

  fetchData();
}, []);

const addToCart = (Products)=>{

  setCart ([...cart, Product]);
};

const totoalvalue = cart.reduce((total,item)={
  
  return = total+item;

})
  

  return (
    <>
      

    </>
  );
};

export default App;