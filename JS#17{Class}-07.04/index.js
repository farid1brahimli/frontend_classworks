// class Person {
//     constructor(name, surname, age, gender) {
//         this.name = name;
//         this.surname = surname;
//         this.age = age;
//         this.gender = gender;

//     }
// }

// const person1 = new Person("Farid", "Ibrahimli", 22, "male");
// const person2 = new Person("Shahveren", "Kazimov", 31, "male");
// const person3 = new Person("Nargis", "Huseynova", 20, "female");


// console.log(person1, person2, person3);

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    celebrateBirthday(){
        this.age = this.age + 1 ;
    }
}

const person1 = new Person("Farid", 22);
person1.celebrateBirthday();
console.log(person1)