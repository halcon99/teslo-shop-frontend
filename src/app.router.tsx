import { Navigate, createBrowserRouter } from "react-router"
import { ShopLayout } from "./shop/layouts/ShopLayout"
import { HomePage } from "./shop/pages/HomePage"
import { ProductPage } from "./shop/pages/ProductPage"
import { GenderPage } from "./shop/pages/GenderPage"

import { LoginPage } from "./auth/pages/LoginPage"
import { RegisterPage } from "./auth/pages/RegisterPage"

import { DashboardPage } from "./admin/pages/DashboardPage"
import { AdminProductsPage } from "./admin/pages/AdminProductsPage"
import { AdminProductPage } from "./admin/pages/AdminProductPage"
import { lazy } from "react"


//con lazy estos layout solo se cargan cuando son necesarios
const AuthLayout= lazy(()=> import("./auth/layouts/AuthLayout"))
const AdminLayout= lazy(()=> import("./admin/layouts/AdminLayout"))

export const AppRouter = createBrowserRouter([
    //MAIN ROUTES
    {
        path: '/',
        element: <ShopLayout/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: 'product/:id',
                element: <ProductPage/>
            },
            {
                path: 'gender/:gender',  //sexo
                element: <GenderPage/>
            },

        ]
    },

    //AUTH ROUTES
    {
        path: '/auth',
        element: <AuthLayout/>,
        children: [
            {
                index: true,
                element: <Navigate to='/auth/login'/>
            },
            {
                path: 'login',
                element: <LoginPage/>
            },
            {
                path: 'register',  
                element: <RegisterPage/>
            },

        ]
    },

    //ADMIN ROUTES
    {
        path: '/admin',
        element: <AdminLayout/>,
        children: [
            {
                index: true,
                element: <DashboardPage/>
            },
            {
                path: 'products',
                element: <AdminProductsPage/>
            },
            {
                path: 'products/:id',
                element: <AdminProductPage/>
            },

        ]
    },
    {
        path: '*',
        element: <Navigate to='/'/>
    }

])

