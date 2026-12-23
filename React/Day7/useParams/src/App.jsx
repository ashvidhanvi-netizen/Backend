import { Routes, Route } from 'react-router-dom';

import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import Counter from './components/Counter';
import ChangeWord from './components/ChangeWord';

const App = () => {

    return (

        <>

            <Routes>

                <Route path="/" element={<ProductList />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/counter" element={<Counter />} />

                <Route path="/change-word" element={<ChangeWord />} />

            </Routes>

        </>

    );
};

export default App;