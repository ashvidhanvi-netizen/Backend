import { useMemo, useState } from "react";

const ProductListing = ({ products }) => {

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("all");

    const categories = useMemo(() => {

        return [...new Set(products.map((item) => item.category))];

    }, [products]);



    const filteredProducts = useMemo(() => {

        let result = [...products];

        // Search by Product Title

        if (search) {

            result = result.filter((item) =>
                item.title.toLowerCase().includes(search.toLowerCase())
            );

        }

        if (category !== "all") {

            result = result.filter((item) =>
                item.category === category
            );

        }

        return result;

    }, [products, search, category]);


    return (

        <>

            <h1>Product Search and Filter</h1>

            <br />

         

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br />
            <br />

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

            <br />
            <br />

            

            <h3>Total Products: {filteredProducts.length}</h3>

            <br />

            {filteredProducts.length === 0 ? (

                <h3>No products found</h3>

            ) : (

                filteredProducts.map((item) => (

                    <div key={item.id}>

                        <h3>{item.title}</h3>

                        <p>Price: ${item.price}</p>

                        <p>Category: {item.category}</p>

                        <br />

                    </div>

                ))

            )}

        </>

    );

};

export default ProductListing;