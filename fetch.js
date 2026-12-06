function fetchData() {
    const api_url = 'https://jsonplaceholder.typicode.com/posts'
    fetch(api_url)
        .then(response => response.json())
        .then(data => console.log(data))
    .catch(error => console.error(`fetching data failed ${error}`))
}

fetchData()


console.log("//////////////////////////////////////////////////////////////////////")

// async/awaite

async function dataFetch() {
    try {
        const api_url = 'https://jsonplaceholder.typicode.com/posts'
        const res = await fetch(api_url)
        const data = await res.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }
    
}
dataFetch()