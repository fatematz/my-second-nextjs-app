// 'use client'
import UsersPage from "@/component/UsersPage";


const PostPage=() => {
    
    const data=fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json())
    console.log( data, "This is " )
    return (
        <div>
            <h1> {data.length} </h1>

            <UsersPage data={data} ></UsersPage>
        </div>
    );
};

export default PostPage;