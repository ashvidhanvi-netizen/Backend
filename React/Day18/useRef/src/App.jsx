import React from 'react';

import StudentForm from './components/StudentForm';
import ScrollContent from './components/ScrollContent';
import Timer from './components/Timer';

const App = () => {

    return (
        <div>

            <StudentForm />

            <hr />

            <ScrollContent />

            <hr />

            <Timer />

        </div>
    );
};

export default App;