// let firstElem = document.querySelector("li");

// console.log(firstElem)

let h1Elem = document.querySelector("h1");
let newElem = document.createElement("li");
let ulElem = document.querySelector("ul");


h1Elem.remove();
ulElem.append(newElem);
newElem.innerText = "TITAN RTX";

