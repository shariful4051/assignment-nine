import React, { use } from 'react';
import AuthContext from '../Auth/AuthContext';
import { Navigate } from 'react-router';

const PrivateRouter = ({children}) => {
    const {user,loding}= use(AuthContext)
    if(loding){
        return <p>loding...</p>
    }
    if(user){
        return children
    }
    return <Navigate to='/login'></Navigate>
};

export default PrivateRouter;