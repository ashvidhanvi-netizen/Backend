import { useNavigate } from 'react-router-dom';

const ProductList = () => {

    const navigate = useNavigate();

    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 2000 },
        { id: 4, name: "Keyboard", price: 1500 }
    ];

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                Product List
            </h1>

            <div className="grid grid-cols-2 gap-5">

                {products.map((product) => (

                    <div key={product.id}
                        className="border p-5 rounded-lg">

                        <h2 className="text-xl font-bold">
                            {product.name}
                        </h2>

                        <p>Price: ₹{product.price}</p>

                        <button
                            onClick={() => navigate(`/product/${product.id}`)}
                            className="bg-blue-500 text-white p-2 mt-3 rounded">

                            View Product

                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default ProductList;