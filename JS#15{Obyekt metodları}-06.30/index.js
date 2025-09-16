// const person = {
//     name : "Farid", 
//     surname : "Ibrahimli",
//     age : 22,
//     setAge(newAge){
//         person.age = newAge;
//     },
//     getYearsBeforeRetirement(){
//         return 65 - this.age;
//     }
// }

// person.setAge(22);                              
// console.log(person.getYearsBeforeRetirement());
// console.log(person);


let cars = [
{
name: "BMW",
price: 10000,
},
{
name: "HONDA",
price: 2000,
},
{
name: "FORD",
price: 3000,
}
]

// let [bmw, honda, ford] = cars;
// console.log(bmw);

let minimum = prompt("Minimum qiymet daxil edin: ");
let maximum = prompt("Maximum qiymet dail edin: ");

// cars.forEach((item, index) => {
//     if (minimum <= item.price <= maximum) {
//         const filterCars = cars.split(",");
//     }
// });
// console.log(filterCars);

const filterCars = cars.filter((item, index)=>{
    return item.price >= minimum && item.price <= maximum;
})

console.log(filterCars);