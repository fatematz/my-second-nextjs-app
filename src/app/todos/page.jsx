
const TodosPage=async () => {
    const res=await fetch("https://jsonplaceholder.typicode.com/users")
    const data=await res.json()
    // console.log( data, "Data" )
    return (
        <div>
            {
              <h1> {data.length} </h1>
           }
        </div>
    );
};

export default TodosPage;


// const TodosPage=async () => {
//     const data=await getData();
//     console.log( data, "Data" )
//     return (
//         <div>
            
//         </div>
//     );
// };


// async function getData () {
//     const res=await fetch("/https://jsonplaceholder.typicode.com/todos");
//     const data=await res.json();

//     return data;
// }

// export default TodosPage;