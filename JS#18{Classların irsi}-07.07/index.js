class Person {
    constructor(surname, name, age, gender){
        this.surname = surname;
        this.name = name;
        this.age = age;
        this.gender = gender;
    }
    setRename(name){
        this.name = name;
    }
}

class Admin extends Person{
    constructor(surname, name, age, gender, role, id){
        super(surname, name, age, gender);
        this.role = role;
        this.id = id;
    }
}

class Player extends Person {
    constructor(surname, name, age, gender, level){
        super(surname, name, age, gender);
        this.level = level;

    }
}