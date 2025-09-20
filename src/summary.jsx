


fetch("https://jsonplaceholder.typicode.com/users")
.then(res => res.json())
.then(data => console.log(data));



const loadData = () => {
    const res = await  fetch ("https://jsonplaceholder.typicode.com/users")
    const data =res.json();
    return data
}