'use client'
import {use} from "react";


const UsersPage=({data}) => {
    const promises=use(data)
    console.log( promises , "promise" )
    return (
        <div>
            <h1> length: {promises.length} </h1>
            {

                promises.map(promise => <div key={promise.id} className="">
                    <h1 className="text-2xl"> {promise.id} </h1>
                </div> )
            }
        </div>
    );
};

export default UsersPage;