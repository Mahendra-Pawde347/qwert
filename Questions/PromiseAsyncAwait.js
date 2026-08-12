//Example: Simulate API Call with Promise

function getData() {
 return new Promise(resolve => {
 setTimeout(() => resolve("Data received"), 1000);
 });
}
getData().then(console.log);


//Using Async/Await
async function fetchData() {
 const result = await getData();
 console.log(result);
}
fetchData();