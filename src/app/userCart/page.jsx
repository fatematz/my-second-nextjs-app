'use client'

import {UserContext} from "@/context2/UserContext";
import {useContext} from "react";

const userCart=({params}) => {
    const {userCart}=useContext(UserContext)
    console.log( userCart, "add to cart" )
    return (
        <div>
            
        </div>
    );
};

export default userCart;