'use client'
import {useState} from "react";
import {FoodContext} from "./FoodContext";

const Provider=({children}) => {
    const [cart, setCart]=useState([])
    // console.log( cart )
    const AddToCart=(food) => {
        setCart([
            ...cart
            , food
        ])
    }

    return (
        <FoodContext value={{cart, setCart, AddToCart}}> {children} </FoodContext>
    );
};

export default Provider;