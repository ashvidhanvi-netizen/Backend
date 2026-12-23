import { useEffect, useState } from "react";
import useFetchDatas from "../hooks/useFetchDatas";

const FetchDatas = () => {

    const [showDatas, setShowDatas] = useState([]);

    const [editId, setEditId] = useState(null);

    const [newName, setNewName] = useState("");

    const { saveData } = useFetchDatas(
        "https://dummyjson.com/users"
    );

    

    useEffect(() => {

        if (saveData.users) {
            setShowDatas(saveData.users);
        }

    }, [saveData]);

  

    const handleEdit = (e) => {

        setEditId(e.id);

        setNewName(e.firstName);

    };

   

    const handleUpdate = (id) => {

        const updatedData = showDatas.map((e) => {

            if (e.id === id) {

                return {
                    ...e,
                    firstName: newName
                };

            }

            return e;

        });

        setShowDatas(updatedData);

        setEditId(null);

        setNewName("");

    };

    return (
        <>

            <h1>User Details</h1>

            {showDatas.map((e) => (

                <div key={e.id}>

                    {editId === e.id ? (

                        <>

                            <input
                                type="text"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                            />

                            <button onClick={() => handleUpdate(e.id)}>
                                Update
                            </button>

                        </>

                    ) : (

                        <>

                            <h2>{e.firstName} {e.lastName}</h2>

                            <p>{e.email}</p>

                            <button onClick={() => handleEdit(e)}>
                                Edit
                            </button>

                        </>

                    )}

                    <hr />

                </div>

            ))}

        </>

    );

};

export default FetchDatas;