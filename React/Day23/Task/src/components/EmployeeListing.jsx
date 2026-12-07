const EmployeeListing = ({ products }) => {

    return (
        <div>

            <h2>Employee Details</h2>

            {products.length === 0 ? (

                <h3>No Employees Found</h3>

            ) : (

                products.map((e) => (

                    <div key={e.id}>

                        <h3>Name: {e.name}</h3>

                        <p>Department: {e.department}</p>

                        <p>Salary: {e.salary}</p>

                        <hr />

                    </div>

                ))

            )}

        </div>
    );
};

export default EmployeeListing;