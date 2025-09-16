let fact = document.querySelector("p");

fetch("https://www.boredapi.com/api/activity")
.then( res => res.json() )
.then( data => {
    // fact.innerHTML = data.activity;
    console.log(data)
})