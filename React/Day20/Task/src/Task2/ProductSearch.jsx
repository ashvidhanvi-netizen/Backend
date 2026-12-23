import React, { useState, useEffect, useRef } from 'react'

const ProductSearch = () => {

    const [products, setProducts] = useState([])

    const [search, setSearch] = useState("")

    const [category, setCategory] = useState("all")

    const [sort, setSort] = useState("")

    const [loading, setLoading] = useState(true)

    const searchRef = useRef()


    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await fetch("https://dummyjson.com/products")

                const data = await response.json()

                setProducts(data.products)

                setLoading(false)

            } catch (error) {

                console.log(error)

                setLoading(false)

            }

        }

        fetchProducts()

        searchRef.current.focus()

    }, [])


   
    const categories = [...new Set(products.map((item) => item.category))]


    
    let filteredProducts = products.filter((item) => {

        const searchMatch = item.title.toLowerCase().includes(search.toLowerCase())

        const categoryMatch = category === "all" || item.category === category

        return searchMatch && categoryMatch

    })


    
    if (sort === "low") {

        filteredProducts.sort((a, b) => a.price - b.price)

    }

    if (sort === "high") {

        filteredProducts.sort((a, b) => b.price - a.price)

    }


    const resetFilters = () => {

        setSearch("")

        setCategory("all")

        setSort("")

        searchRef.current.focus()

    }


    return (

        <div className="container">

            <h1>Product Search and Filter</h1>

            {/* Search Input */}

            <input
                type="text"
                placeholder="Search Product Name"
                ref={searchRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />


            {/* Category Dropdown */}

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


         

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
            >

                <option value="">Sort Price</option>

                <option value="low">Low to High</option>

                <option value="high">High to Low</option>

            </select>


            <button onClick={resetFilters}>
                Reset
            </button>


            

            {loading ? (

                <div className="product-grid">

                    {[1, 2, 3, 4, 5, 6].map((item) => (

                        <div className="skeleton" key={item}>

                            <div className="skeleton-image"></div>

                            <div className="skeleton-text"></div>

                            <div className="skeleton-text"></div>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="product-grid">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map((item) => (

                            <div className="product-card" key={item.id}>

                                <img src={item.thumbnail} alt={item.title} />

                                <h3>{item.title}</h3>

                                <p>Category: {item.category}</p>

                                <h4>Price: ${item.price}</h4>

                            </div>

                        ))

                    ) : (

                        <h3>No Products Found</h3>

                    )}

                </div>

            )}

        </div>

    )

}

export default ProductSearch