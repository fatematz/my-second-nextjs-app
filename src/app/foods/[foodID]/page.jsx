import Image from "next/image";
import Link from "next/link";


const FoodDetails=async ({params}) => {
    const {foodID}=await params;
    // console.log( foodID , "Click" )
    // console.log( await params, " hi" )


    const res=await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodID}`)
    const data=await res.json();
    console.log( data )
    const {dish_name, image_link, main_ingredients }=data.data
    // console.log( food, "hello" )
    return (
        <div className="flex justify-center items-center h-screen">
        <div className="">
            <h1>Name : {dish_name}</h1>
            <Image
                src={image_link}
                alt={dish_name}
                width={200}
                height={200}
                />
                
                <h2>Ingredients: </h2>
                {
                    main_ingredients.map((main, ind) => <li key={ind}>
                        {main}
                    </li>)
                }
            <Link href="/foods">
            <div className="badge badge-outline">Back</div>
            </Link>
            </div>
            </div>
    );
};

export default FoodDetails;