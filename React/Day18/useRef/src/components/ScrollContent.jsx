import React, { useRef } from 'react';

const ScrollContent = () => {

    const homeRef = useRef();
    const aboutRef = useRef();
    const contactRef = useRef();

    const scrollToSection = (ref) => {

        ref.current.scrollIntoView({
            behavior: "smooth"
        });

    };

    const backToTop = () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    return (
        <div>

            <div className="flex gap-5 p-5 bg-gray-200">

                <button onClick={() => scrollToSection(homeRef)} className="bg-blue-500 text-white p-2 rounded">
                    Home
                </button>

                <button onClick={() => scrollToSection(aboutRef)} className="bg-green-500 text-white p-2 rounded">
                    About
                </button>

                <button onClick={() => scrollToSection(contactRef)} className="bg-red-500 text-white p-2 rounded">
                    Contact
                </button>

            </div>

            <section ref={homeRef} className="h-screen bg-blue-200 p-10">

                <h1 className="text-4xl font-bold">Home Section</h1>
                <p>Welcome to our website!</p>

            </section>

            <section ref={aboutRef} className="h-screen bg-green-200 p-10">

                <h1 className="text-4xl font-bold">About Section</h1>
                <p>This is our about page.</p>

            </section>

            <section ref={contactRef} className="h-screen bg-red-200 p-10">

                <h1 className="text-4xl font-bold">Contact Section</h1>
                <p>Contact us here!</p>

            </section>

            <button onClick={backToTop} className="bg-black text-white p-3 rounded m-5">
                Back to Top
            </button>

        </div>
    );
};

export default ScrollContent;