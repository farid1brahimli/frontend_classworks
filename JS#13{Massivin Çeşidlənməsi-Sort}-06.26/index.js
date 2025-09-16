let names = ["Hofstadter", "Cooper", "Wolowitz", "Koothrappali"];

names.sort((b, a) => {
    if (a < b) {
        return -1;
    } else if(a > b) {
        return 1;
    } else{
        return 0;
    }
});
console.log(names)