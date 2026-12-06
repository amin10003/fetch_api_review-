function uploadData() {
    const api_url = 'https://jsonplaceholder.typicode.com/posts'
    fetch(api_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: crypto.randomUUID(),
            title: "My new firts post ever",
            body: "This is my first new post method i tried to post"
        })
    }).then(res => res.json())
        .then(data => console.log(`check the new post data : ${JSON.stringify(data)}`))
    .catch(error => console.error(`What is the Error => ${error}`))
}

uploadData()

async function as_upload_data() {
    try {
        const api_url = 'https://jsonplaceholder.typicode.com/posts'
    const res = await fetch(api_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: crypto.randomUUID(),
            title: "This is post method 2",
            body: "This is post method 2 with async/await"
        })
    })
    const data = await res.json()
    console.log(data)

    } catch (error) {
        console.log("you messed:", error)
    }
}

as_upload_data()