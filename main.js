//1-

// let num = '123'
// console.log(Number(num) +7);

//2-

// let value = 0;

// if (!value) {
//   console.log("Invalid");
// } else {
//   console.log(value);
// }

//3- 

// for (let i = 1; i <= 10; i++) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }

//4- 
// const numbers = [1, 2, 3, 4, 5];
// const evenNumbers = numbers.filter(num => num % 2 === 0);
// console.log(evenNumbers);

//5- 
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const mergedArray = [...arr1, ...arr2];
// console.log(mergedArray); 

//6- 
// let dayNumber = 2;
// let dayName;

// switch(dayNumber) {
//   case 1:
//     dayName = "Sunday";
//     break;
//   case 2:
//     dayName = "Monday";
//     break;
//   case 3:
//     dayName = "Tuesday";
//     break;
//   case 4:
//     dayName = "Wednesday";
//     break;
//   case 5:
//     dayName = "Thursday";
//     break;
//   case 6:
//     dayName = "Friday";
//     break;
//   case 7:
//     dayName = "Saturday";
//     break;
//   default:
//     dayName = "Invalid day";
// }

// console.log(dayName);

// 7- 
// const arr = ["a", "ab", "abc"];c
// const lengths = arr.map(str => str.length);
// console.log(lengths); 

//8- 
// function checkDivisible(num) {
//   return (num % 3 === 0 && num % 5 === 0) ? "Divisible by both" : "Not divisible by both";
// }

// console.log(checkDivisible(15)); 
// console.log(checkDivisible(10));


// 9- 
// const square = num => num * num;

// console.log(square(5));

//10-
// function fn() {
//     const person = {
//         name : 'john',
//         age : 25
//     }
    
//     const {name , age} = person;

//     console.log(`${name} is ${age} years old`);
    
    
    
// }
// fn()







// 11-
// function sum(...num) {
   
    
    
//     console.log(num);
// }
// sum(10 + 5)

//12-
// function pr() {
//     return new Promise((resolve)=>{
//         setTimeout(() => {
            
//             console.log('Success');
//             resolve()
//         }, 3000);
//     })
// }
// const end = await pr();
// console.log(end);


//13- 
// function arr() {
//       const arr1 = [1, 3, 7, 2, 4];
//   const result = arr1.find(num => num === 7);
//   console.log(result); 
// }
// arr()


//14- 
// function getKeys(obj) {
//     return Object.keys(obj)
   
    
// }
//  const person = {name : 'john' , age :25}
//     console.log(getKeys(person));

//15- 
// function spl() {
//     const arr = "The quick brown fox"
//    const end = arr.split(' ' , 4)
//     console.log(end);
    
// }
// spl()

//________________________________________________________________________

//Qustions 
//1- What is the difference between forEach and for...of? When would you use each?



//2-What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples?
// في الـ var لو عملت فاريبول وعملت لوج مثلا للفاريبول دة فوق خالص بيعملها ديكلريشن فوق ومتاحة انك تسخدمها عادي
//ف الكونست بيطلعها فوق بس لازم تعملها resultion 
// let لازم تعملها Resultion


//3-What are the main differences between == and ===?
//== بيبص ع الفاليو بس وبيمشي ب طريقة type corion وبيحول لوحدو
// === key + value بتبص ع الفاليو والتايب

//-4 Explain how try-catch works and why it is important in async operations.?
// مهمة جدا مع الـ async علشان الاخطاء بتظهر بعدين 
// catch بتحط فيها الايرور 
// try بتحط فيها الكود اللي هيتنفز

//5- What’s the difference between type conversion and coercion? Provide examples of each.?
/*     type conversion تحويل صريح بتحولو انت بنفسك      
    بتحول مثلا الرقم ل boolean or string زي كدا مثلا 
    let x = 10; 
    console.log(String(x))
    كدا اناحولتو 
    ____
    type coercion تحويل ضمني 
    اللغة هي اللي بتحول مع  + مثلا بتعمل كونكات زي مثلا
    const y = '10' + 5
    ف ب كدا هيتعامل مع البلص انها كونكات ف الاوت بوت اللي هيطلع 105 
    مع السالب مثلا هيحول تلقائي لوحدو زي مثلا
    const y = '10' - 5
    output هيطلع كدا 5 وبكدا حول لوحدو 

*/
