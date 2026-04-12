'use client'

import {useState} from "react";


const Count=() => {
    
    const [click, setClick]=useState(0)
    const [openText ,setOpenText] = useState( false )

    
    const btnIncrease= () => {
        setClick(click + 1)
    }
    
    const btnDecrease=() => {
        if(click>0) {
                setClick(click - 1)
        }
    
    }

    const textFunction=() => {
        
        setOpenText(true)
    }

    return (
        <div>
            <h2 className="text-5xl">Count: {click} </h2>
            <button onClick={() => btnIncrease()} className="text-2xl font-bold border-2 border-green-500 rounded-2xl mt-4 p-2">Increase</button>

            <button onClick={() => btnDecrease()} className="text-2xl font-bold border-2 border-green-500 rounded-2xl mt-4 p-2 ml-3">Decrease</button>

            {openText && <p className="text-3xl text-yellow-500 mt-[30px]"> Welcome </p>}

            <button onClick={() => textFunction()} className="text-2xl border-2 border-red-500 mt-[20px]">Click and see</button>
        </div>
    );
};

export default Count;