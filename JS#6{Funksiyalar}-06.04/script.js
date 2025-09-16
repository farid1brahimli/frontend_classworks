// function mathOperations(a, b, c) {
//     if ((a>b && a<c) || (a<b && a>c)) {
//         return a;
//     } else if((b>a && b<c) || (b<a && b>c)){
//         return b;
//     }else if((c>a && c<b) || (c<a && c>b)){
//         return c;
//     }else{
//         return 'Iki ve ya uc deyer eynidir';
//     }
// }

// console.log(mathOperations(5, 3, 9));   //5
// console.log(mathOperations(5, 9, 3));   //5
// console.log(mathOperations(3, 5, 9));   //5
// console.log(mathOperations(9, 5, 3));   //5
// console.log(mathOperations(3, 9, 5));   //5
// console.log(mathOperations(9, 3, 5));   //5
// console.log(mathOperations(9, 5, 5));   // Iki ve ya uc deyer eynidir
// console.log(mathOperations(9, 9, 5));   // Iki ve ya uc deyer eynidir
// console.log(mathOperations(5, 5, 5));   // Iki ve ya uc deyer eynidir





// let isEven = (a) => {
//     if (a % 2 === 0) {
//         return true;
//     }else{
//         return false;
//     }
// }

// console.log(isEven(6))





// function dataToMinutes(a, b) {  

//  return a * 60 + b;
// }

// console.log(dataToMinutes(5, 3)); 
// console.log(dataToMinutes(3, 38));





// function dataToSeconds(a, b, c) {  //a -saat b-deqiqe c-saniye
//   return a * 3600 + b * 60 + c;
// }

// console.log(dataToSeconds(1, 1, 34)); // 3694





// function kebabToUpper(kebab) {
//     const newStr = kebab.toUpperCase().replace("-", "_");
// const upperStr = newStr.toUpperCase();
//     return newStr; 
// }

// console.log(kebabToUpper('first-user')) ;



// function isValidNumber(a) {
//     if ((a.length == 13) && (a[0]=='+') && (a[1] == '7')) {
//         return true
//     } else {
//         return false;
//     }
// }

// console.log(isValidNumber('+794398349809'));
// console.log(isValidNumber('+79439834989'));
// console.log(isValidNumber('-894398349809'));

