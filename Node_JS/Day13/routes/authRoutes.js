import express from "express";

import {
    addingDatas,
    loginDatas,
    getDashboard
} from "../controllers/authcontrollers.js";

import {
    authenticate,
    authMiddleware,
    roleCheck
} from "../middleware/authMiddleware.js";


const routes = express.Router();

routes.post("/register", addingDatas);

routes.post("/login", loginDatas);


routes.get(
    "/dashboard",
    authenticate,
    getDashboard
);

routes.get(
    "/admin",
    authenticate,
    authMiddleware,
    roleCheck,
    getDashboard
);


export default routes;