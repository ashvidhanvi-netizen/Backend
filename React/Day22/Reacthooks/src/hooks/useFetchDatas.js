import { useEffect, useState } from "react";

const useFetchDatas = (url) => {

    const [saveData, setSaveData] = useState([]);

    const fetchData = async () => {

        try {
            const res = await fetch(url);
            const changeData = await res.json();

            setSaveData(changeData);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return { saveData };

};

export default useFetchDatas;