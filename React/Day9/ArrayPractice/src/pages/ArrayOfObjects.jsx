import { useState } from 'react';

const ArrayOfObjects = () => {

    const [arrObj, setArrObj] = useState([
        { name: "React", age: "22", salary: 30000 },
        { name: "React", age: "22", salary: 20000 },
        { name: "React", age: "22", salary: 40000 },
        { name: "React", age: "22", salary: 80000 }
    ]);

    const handleClick = () => {

        const copy = [...arrObj];

        copy.push({ name: "Java", age: 23, salary: 60000 });

        setArrObj(copy);
    };

    return (
        <>
            <div>
                {arrObj.map((e, i) => (
                    <div key={i}>
                        <h2>{e.name}</h2>
                        <h2>{e.age}</h2>
                        <h2>{e.salary}</h2>
                    </div>
                ))}

                <button onClick={handleClick}>Click to Add</button>
            </div>
        </>
    );
};

export default ArrayOfObjects;