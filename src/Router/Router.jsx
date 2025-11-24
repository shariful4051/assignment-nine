import React, { Children } from 'react';
import { createBrowserRouter } from 'react-router';
import RootLayOut from '../component/RootLayOut';
import Home from '../component/Home';
import AllProducts from '../component/AllProducts';
import MyBits from '../component/MyBits';
import Login from '../component/Login';
import Register from '../component/Register';
import PrivateRouter from '../Private-Router/PrivateRouter';
import MyProducts from '../component/MyProducts';
import RecentCardDetails from '../component/RecentCardDetails';

const Router = createBrowserRouter([
    {
        path:'/',
        Component:RootLayOut,
        errorElement:<p>This page is not found</p>,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:'/allProducts',
                element:<AllProducts></AllProducts>
            },
            {
                path:'/myBits',
                element:<PrivateRouter>
                    <MyBits></MyBits>
                </PrivateRouter>
            },
            {
                path:'/myProducts',
                element:<PrivateRouter>
                    <MyProducts></MyProducts>
                </PrivateRouter>
            },
            {
                path:'/cardDetails/:id',
                loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
                element:<RecentCardDetails></RecentCardDetails>
            },
            {
                path:'/login',
                Component:Login
            },
            {
                path:'/register',
                Component:Register
            }
        ]

    }
])

export default Router;