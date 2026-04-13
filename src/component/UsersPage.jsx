'use client'
import Link from "next/link";
import {use} from "react";
import {UserContext} from "@/context2/UserContext";
import {useContext} from "react";


const UsersPage=({data}) => {
    const promises=use(data)
    console.log(promises, "promise")
        const {UserAddToCart} = useContext(UserContext)
    return (
        <div className="container">
            <h1> length: {promises.length} </h1>
            {

                promises.map(promise => <div key={promise.id} className="">
                    <h1 className="text-2xl"> {promise.name} </h1>
                    <Link href="/userCart"  >
                    <button onClick={() => UserAddToCart(data)} className="text-2xl border-2 border-red 500">Add to Cart</button>
                    </Link>
                </div> )
            }
        </div>
    );
};

export default UsersPage;