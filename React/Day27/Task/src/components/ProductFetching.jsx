import {useEffect, useState} from 'react'
import ProductListing form './components/ProductListing'

const ProductFetching = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async ()=>{

        try {
            const res = await fetch ("https://dummyjson.com/products");
            const result = await res.Json();
            setProducts(result.products);

        } catch (error) {
            console.log("Error fetching Products" , error);
            
        } finally {

            setLoading (false);
        }
        
    };

    useEffect (()=> {

        fetchData();
    }, []);

    if (loading) {

        return <h2>Loading</h2>
    }

  return (
    <>
      
    <ProductListing products = {products}/>
    </>
  );
};

export default ProductFetching;