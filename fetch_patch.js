// function patchedData(id) {
    
//     const api_url = `https://jsonplaceholder.typicode.com/posts/${id}`
//     fetch(api_url, {
//         method: "PATCH",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
            
//             body: "This data wa patched later"
//         })
//     }).then(res => res.json())
//         .then(data => console.log(data))
//         .catch(erorr => console.error("This error was found here:", erorr))
    
//     console.log(api_url);
// }

// patchedData(1);
// patchedData(5);
// patchedData(25);


async function async_patch_data(id) {
    try {
        const api_url = `https://jsonplaceholder.typicode.com/posts/${id}`
    const res =  await fetch(api_url, {
        method: "PATCH",
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify({
            id:id,
            title: `This is a patched title with the id: ${id}`
        })
    })
        const data = await res.json()
        console.log(api_url);
        console.log(data)
    
        
    } catch (erorr) {
        console.error("This is the Error found:", erorr)
    } finally {
        console.log("This process has ended")
   }
}


async_patch_data(28)
async_patch_data(58)
async_patch_data(69)


