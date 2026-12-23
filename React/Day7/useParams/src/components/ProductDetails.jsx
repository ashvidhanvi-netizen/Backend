import { useParams, useNavigate } from 'react-router-dom';

const ProductDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 2000 },
        { id: 4, name: "Keyboard", price: 1500 }
    ];

    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return <h2>Product Not Found</h2>;
    }

    return (

        <div className="p-5">

            <h1 className="text-2xl font-bold">
                Product Details
            </h1>

            <h2 className="mt-5">Name: {product.name}</h2>

            <p>Price: ₹{product.price}</p>

            <button
                onClick={() => navigate('/')}
                className="bg-green-500 text-white p-2 mt-5 rounded">

                Back to Products

            </button>

        </div>
    );
};

export default ProductDetails;