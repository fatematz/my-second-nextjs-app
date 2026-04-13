'use client'
import {FoodContext} from "@/context/FoodContext";
import Image from "next/image";
import Link from "next/link";
import {useContext} from "react";


const FoodCard=({food}) => {
    
    const {id, dish_name, image_link } = food
  const {AddToCart} = useContext(FoodContext)
  
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-xl border-2 border-gray-300 p-4 ">
  <figure>
                    <Image
                        src={image_link}
                        alt={dish_name}
                        width={200}
                        height={200}
                    />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {dish_name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-end">

              <Link href="cart">
              <div onClick={() => AddToCart(food) } className="badge badge-outline">Add to Cart</div>
              </Link>


               {/* <div className="badge badge-outline">Add to Cart</div> */}
              
              <Link href={`/foods/${id}`}>
                    <div className="badge badge-outline">Show Details</div>
              </Link>

    </div>
  </div>
</div>
        </div>
    );
};

export default FoodCard;