import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Profile = () => {

    const { theme } = useContext(ThemeContext);

    return (

        <>

            <h1>Profile Page</h1>

            <h3>Current Theme: {theme}</h3>

            <p>Welcome to your Profile</p>

        </>

    );

};

export default Profile;
