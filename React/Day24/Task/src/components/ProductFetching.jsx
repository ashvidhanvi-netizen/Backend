import { useEffect, useMemo, useState } from "react";
import ProductListing from "./ProductListing";

const ProductFetching = () => {

    const [products, setProducts] = useState([]);

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("all");

    const [sort, setSort] = useState("");

    const [theme, setTheme] = useState(false);


    

    useEffect(() => {

        const fetchProducts = async () => {

            const response = await fetch("https://dummyjson.com/products?limit=10");

            const result = await response.json();

            setProducts(result.products);

        };

        fetchProducts();

    }, []);



    const filteredProducts = useMemo(() => {

        console.log("Product calculations running");

        const copy = [...products];

        const searchData = copy.filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
        );

        const categoryData = searchData.filter((item) =>
            category === "all" ? true : item.category === category
        );

        const sortData = categoryData.sort((a, b) => {

            if (sort === "low") {
                return a.price - b.price;
            }

            if (sort === "high") {
                return b.price - a.price;
            }

            return 0;

        });

        return sortData;

    }, [products, search, category, sort]);


    

    const totalPrice = useMemo(() => {

        console.log("Total price calculation running");

        return filteredProducts.reduce((total, item) => {
            return total + item.price;
        }, 0);

    }, [filteredProducts]);


    

    const categories = useMemo(() => {

        return [...new Set(products.map((item) => item.category))];

    }, [products]);


    return (

        <div style={{
            backgroundColor: theme ? "black" : "white",
            color: theme ? "white" : "black",
            minHeight: "100vh",
            padding: "20px"
        }}>

            <h2>Product Management</h2>

            {/* Theme */}

            <button onClick={() => setTheme(!theme)}>
                {theme ? "Light Theme" : "Dark Theme"}
            </button>

            <br /><br />

            

            <input
                type="text"
                placeholder="Search Product"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />


            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >

                <option value="all">All Categories</option>

                {categories.map((item, index) => (

                    <option key={index} value={item}>
                        {item}
                    </option>

                ))}

            </select>

            <br /><br />


            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
            >

                <option value="">Default</option>

                <option value="low">Low to High</option>

                <option value="high">High to Low</option>

            </select>

            <br /><br />

     

            <h3>Total Price: ${totalPrice.toFixed(2)}</h3>

            <h3>Total Products: {filteredProducts.length}</h3>

            <br />


            <ProductListing products={filteredProducts} />

        </div>

    );

};

export default ProductFetching;