const ProductListing = ({ products }) => {

    return (

        <div>

            {products.map((item) => (

                <div key={item.id}>

                    <h3>{item.title}</h3>

                    <p>Category: {item.category}</p>

                    <p>Price: ${item.price}</p>

                    <hr />

                </div>

            ))}

        </div>

    );

};

export default ProductListing;