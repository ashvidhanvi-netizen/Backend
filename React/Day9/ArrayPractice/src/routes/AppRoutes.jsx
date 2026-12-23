import { Routes, Route } from 'react-router-dom';

import Array from '../pages/Array';
import ArrayOfObjects from '../pages/ArrayOfObjects';

const AppRoutes = () => {

    return (
        <>
            <div>
                <Routes>
                    <Route path="/" element={<Array />} />
                    <Route path="/ArrayOfObjects" element={<ArrayOfObjects />} />
                </Routes>
            </div>
        </>
    );
};

export default AppRoutes;