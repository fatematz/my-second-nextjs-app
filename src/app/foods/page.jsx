import FoodCard from "@/component/FoodCard";
import React from 'react';

const FoodPage=async () => {
    const res=await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods")
    const data =await res.json() 
    const foodCards = data.data
    console.log( foodCards )
    return (
        <div>
            <h1 className="text-2xl"> length: {foodCards.length} </h1>
            
                <div className="grid grid-cols-3 gap-4 container py-40">
                {
                    foodCards.map(food=> <FoodCard key={food.id} food={food} ></FoodCard>)
                }
               </div>
            
        </div>
    );
};

export default FoodPage;