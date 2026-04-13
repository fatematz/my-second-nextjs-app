'use client'
import {useState} from "react";
import {UserContext} from "./UserContext";

const UserProvider=({children}) => {
    const [userCart, setUserCart]=useState([])
    
    const UserAddToCart=(data) => {
        setUserCart([...userCart, data ])
    }
    return (
     <UserContext value={{userCart, setUserCart, UserAddToCart}}> {children} </UserContext>
    );
};

export default UserProvider;