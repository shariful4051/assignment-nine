import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router';

const RootLayOut = () => {
    return (
        <div className='max-w-[1200px] mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayOut;