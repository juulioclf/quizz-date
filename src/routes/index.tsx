import React from "react";
import { Routes, Route } from "react-router-dom";
import { Login } from "../pages/Login";
import { Home } from "../pages/Home";
import { Quizz1 } from "../pages/quizz1";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/home" element={<Home/>} />

            <Route path="/1" element={<Quizz1/>} />
            {/* <Route path="/2" element={<Quizz2/>} />
            <Route path="/3" element={<Quizz3/>} />
            <Route path="/4" element={<Quizz4/>} />
            <Route path="/5" element={<Quizz5/>} /> */}

        </Routes>
    );
}

export default AppRoutes;
