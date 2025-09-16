
// let billionaires = [ 

// { 
//   name: "Ali", 
//   surname: "Aghayev", 
//   worth:120 
// }, 
// { 
//   name: "Elon", 
//   surname: "Musk", 
//   worth:22380000000
// },  

// { 
//   name: "Jeff", 
//   surname: "Bezos", 
//   worth:12690000000
// } 

//  ]

//  let name = prompt("Ad daxil edin: ");

//  const result = billionaires.find((item, index) => {
//     return item.name == name ;
//  });

//  console.log(result);


// let arr = [12, 21, 9, 49, 102];

// let singularSum = 0;
// let pairSum = 0;

// arr.forEach((item, index) => {
//     if (item % 2 == 0) {
// pairSum += item
//     } else {
//     singularSum += item
//     }
// });


// console.log(pairSum - singularSum);

// let users = [
//     {
//         name: "Fuad",
//         age: 22,
//     },
//     {
//         name: "Fidan",
//         age: 14,
//     },
//     {
//         name: "Nail",
//         age: 5,
//     },
//     {
//         name: "Eyvaz",
//         age: 12,
//     },
//     {
//         name: "Emin",
//         age: 3,
//     },

// ]

// const result = users.filter((item, index) => {
//     return item.age > 10;
// })

// console.log(result);

// let users = [
//     {
//         name: "Dauf",
//         age: 22,
//     },
//     {
//         name: "nadIF",
//         age: 14,
//     },
//     {
//         name: "Nail",
//         age: 5,
//     },

//     {
//         name: "Zavye",
//         age: 12
//     },
//     {
//         name: "Emin",
//         age: 3
//     }]

//     let result = users.map((item) => {
//     if (item.age > 10) {
//         return {
//             ...item,
//             name: item.name.split("").reverse().join(""),
//         };
//     }
//     else {
//         return item;
//     }
// });
// console.log(result);

// const result = users.map((item, index) => {
//     if (item.age > 10) {

//         item.name = item.name.split("").reverse().join("");


//     }
//     return item;
// })

// console.log(users)


