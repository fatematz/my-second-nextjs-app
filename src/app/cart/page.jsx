'use client'

import {FoodContext} from "@/context/FoodContext";
import {useContext} from "react";

const CartPage=({params}) => {
    const {cart}=useContext(FoodContext)
    console.log( cart )
    return (
        <div>
            <h1>  </h1>
        </div>
    );
};

export default CartPage;