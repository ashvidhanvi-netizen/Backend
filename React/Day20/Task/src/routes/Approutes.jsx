import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Layout from '../components/Layout'

import StudentManagement from '../Task1/StudentManagement'
import ProductSearch from '../Task2/ProductSearch'
import Stopwatch from '../Task3/Stopwatch'
import EmployeeSalary from '../Task4/EmployeeSalary'

const AppRoutes = () => {

    return (

        <Routes>

            <Route path="/" element={<Layout />}>

                <Route index element={<Navigate to="/task1" />} />

                <Route path="task1" element={<StudentManagement />} />

                <Route path="task2" element={<ProductSearch />} />

                <Route path="task3" element={<Stopwatch />} />

                <Route path="task4" element={<EmployeeSalary />} />

            </Route>

        </Routes>

    )

}

export default AppRoutes