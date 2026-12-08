import { useState, useEffect } from "react";

const UserDetails = () => {

    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [sort, setSort] = useState("asc");

    const [page, setPage] = useState(1);

    const usersPerPage = 5;



    const fetchUsers = async () => {

        setLoading(true);

        setError("");

        try {

            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            const data = await response.json();

            setUsers(data);

        }

        catch (error) {

            setError(error.message);

        }

        finally {

            setLoading(false);

        }

    };



    useEffect(() => {

        fetchUsers();

    }, []);


    const filteredUsers = users.filter((user) =>

        user.name.toLowerCase().includes(search.toLowerCase())

    );



    const sortedUsers = [...filteredUsers].sort((a, b) => {

        if (sort === "asc") {

            return a.name.localeCompare(b.name);

        }

        else {

            return b.name.localeCompare(a.name);

        }

    });


    const lastIndex = page * usersPerPage;

    const firstIndex = lastIndex - usersPerPage;

    const currentUsers = sortedUsers.slice(firstIndex, lastIndex);

    const totalPages = Math.ceil(sortedUsers.length / usersPerPage);



    useEffect(() => {

        setPage(1);

    }, [search, sort]);


    return (

        <div className="container">

            <h1>USER DETAILS</h1>


            <input

                type="text"

                placeholder="Search User by Name"

                value={search}

                onChange={(e) => setSearch(e.target.value)}

            />



            <select

                value={sort}

                onChange={(e) => setSort(e.target.value)}

            >

                <option value="asc">Name A-Z</option>

                <option value="desc">Name Z-A</option>

            </select>



            <button onClick={fetchUsers}>

                Refresh

            </button>



            {loading && <h3>Loading Users...</h3>}



            {error && <h3>{error}</h3>}



            {!loading && !error && (

                <>

                    <h3>Total Users: {filteredUsers.length}</h3>


                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Phone</th>

                                <th>City</th>

                                <th>Company</th>

                            </tr>

                        </thead>


                        <tbody>

                            {currentUsers.map((user) => (

                                <tr key={user.id}>

                                    <td>{user.id}</td>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>{user.phone}</td>

                                    <td>{user.address.city}</td>

                                    <td>{user.company.name}</td>

                                </tr>

                            ))}


                            {filteredUsers.length === 0 && (

                                <tr>

                                    <td colSpan="6">

                                        No Users Found

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>



                    <div>

                        <button

                            onClick={() => setPage(page - 1)}

                            disabled={page === 1}

                        >

                            Previous

                        </button>


                        <span>

                            Page {page} of {totalPages}

                        </span>


                        <button

                            onClick={() => setPage(page + 1)}

                            disabled={page === totalPages || totalPages === 0}

                        >

                            Next

                        </button>

                    </div>

                </>

            )}

        </div>

    );

};

export default UserDetails;