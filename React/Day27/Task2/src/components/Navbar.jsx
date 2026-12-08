import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

const Navbar = () => {

    const { theme, setTheme } = useContext(ThemeContext);

    const changeTheme = () => {

        setTheme(theme === "light" ? "dark" : "light");

    };

    return (

        <>

            <nav>

                <h2>My Application</h2>

                <Link to="/">Home</Link>

                <Link to="/profile">Profile</Link>

                <button onClick={changeTheme}>

                    {theme === "light" ? "Dark Mode" : "Light Mode"}

                </button>

            </nav>

        </>

    );

};

export default Navbar;