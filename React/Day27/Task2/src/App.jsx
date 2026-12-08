import { BrowserRouter, Routes, Route } from "react-router-dom";

import ThemeProvider from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Profile from "./components/Profile";

const App = () => {

    return (

        <>

            <ThemeProvider>

                <BrowserRouter>

                    <div className="app">

                        <Navbar />

                        <Routes>

                            <Route path="/" element={<Home />} />

                            <Route path="/profile" element={<Profile />} />

                        </Routes>

                    </div>

                </BrowserRouter>

            </ThemeProvider>

        </>

    );

};

export default App;