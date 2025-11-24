import React, { useEffect, useState } from 'react';
import AuthContext from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../FireBase/Firebase.config';

const googleProvider = new GoogleAuthProvider()

const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
    console.log('auth providr',user);
    const [loding,setLoding] = useState(true)

    //-------------creatUser-----------
    const createUser =(email,password)=>{
        return  createUserWithEmailAndPassword(auth,email,password);
    }

    //-----------LoginUser------------
    const loginUser = (email,password)=>{
        return signInWithEmailAndPassword(auth,email,password)
    }

//-------------------logout------------
    const logOutUser = ()=>{
        return signOut(auth);
    }
    //----------googleLogin---------
    const googleLogin = ()=>{
        return signInWithPopup(auth,googleProvider)
    }

    useEffect(()=>{
        const subscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            setLoding(false)
        })
        return ()=>{subscribe()}
    },[])

    const authInfo = {
        createUser,
        loginUser,
        googleLogin,
        logOutUser,
        user,
        setUser,
        loding
    }
    return (
        <div>
            <AuthContext value={authInfo}>{children}</AuthContext>
        </div>
    );
};

export default AuthProvider;