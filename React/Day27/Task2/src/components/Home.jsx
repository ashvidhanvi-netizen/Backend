import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Home = () => {

    const { theme } = useContext(ThemeContext);

    return (

        <>

            <h1>Home Page</h1>

            <h3>Current Theme: {theme}</h3>

            <p>Welcome to the Home Page</p>

        </>

    );

};

export default Home;