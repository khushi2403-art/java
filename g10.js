// let name='khushi';
// let subject="javascript";
// console.log('Student name:',name);
// console.log('Subject:',subject);


// let marks=84;
// let percentage=84.5;
// console.log('marks:',marks);
// console.log('percentage:',percentage);


// let ispassed=true;
// console.log('is student passed?',ispassed);
// let result;
// console.log('result:',result);



// let attendence=null;
// console.log('attendance',attendence);

// let student={
//     name:'khushi',
//     course:'BE',
//     ispresnt:true
// };
// console.log(student);
// console.log('student name:',student.name);


// let subjects=['maths','physics','javascript'];
// console.log(subjects);
// console.log(subjects[1]);


// let id=Symbol("studentid");
// console.log(id);


// let bifnum=12345678976543987654n;
// console.log(bifnum);


// let value=10;
// console.log(typeof value);



// let a=10;
// console.log(a);
// function sum(x,y)
// {
//     console.log(x+y);
// }
// sum(10,20);


// const gfg=()=>{
//     console.log("Hiiiiii!");
// }
// gfg();



// function foo(){
//     let b=1;
//     function inner(){
//         return b;
//     }
//     return inner;
// }
// let get_func_inner=foo();
// console.log(get_func_inner());
// console.log(get_func_inner());
// console.log(get_func_inner());





// function greet()
// {
//     console.log('hellooo');

// }
// const greetExp=function(){
//     console.log('hello from expression');

// };
// greet();
// greetExp();




// function greet(name){
//     console.log('hello',{name});
// }
// greet ('computer science');
// greet();






// function student(details){
//     console.log('Name: ',details.name);
//     console.log('Roll no. : ',details.roll);
//     console.log('Course: ',details.course);
// }
// student({
//     name:"Khushi",
//     roll: 2510990118,
//     course:'B tech'
// });



// function greet(name,msg='Good Morninggg')
// {
//     console.log(msg +' '+ name);
// }
// greet("Khushi");
// greet("Khushi",'Welcomee');



// function add(){
//     let sum=0;
//     for(let i=0;i<arguments.length;i++)
//     {
//         sum+=arguments[i];
//     }
//     return sum;
// }
// console.log(add(10,20,50,10,20,41));




// function add(...numbers){
//     let sum=0;
//     for(let n of numbers){
//         sum+=n;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20,25));




// function update(val){
//     val=50;
// }
// let x=10;
// update(x);
// console.log(x);



// function updateArray(arr){
//     arr.push(5,3,6,8,1);
// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums);




// function factorial(n){
//     if(n===1){
//         return 1;
//     }
//     return n*factorial(n-1);
// }
// console.log(factorial(6));




// function fib(n){
//     if(n===0){
//         return 0;
//     }
//     if(n===1){
//         return 1;
//     }
    
//     return fib(n-1)+fib(n-2);
// }
// console.log(fib(6));



// function greet(name,callback){
//     console.log('hellooo'+name);
//     callback();
// }
// function sayBye(){
//     console.log('Goodbyeee!!!');

// }
// greet('Khushi', sayBye);



// function outer(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// let counter=outer();
// counter();
// counter();
// counter();




// function counter(){
//     let count=0;
//     return{
//         increment:function(){
//             count++;
//             console.log(count);},
//             decrement:function(){
//                 count--;
//                 console.log(count);
//             }
//         };
//     }
//  let c=counter();
//  c.increment();
//  c.increment();
//  c.decrement();
//  console.log(c.count);   




// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting+","+name);
//     };
// }
// let sayhello=greetFactory('hello');
// let sayHi=greetFactory('hii');
// sayhello('khushi');





// function createMultiplier(multiplier){
//     return function(number){
//         return number*multiplier;
//     };
// }
// let double=createMultiplier(2);
// let triple=createMultiplier(3);
// console.log(double(5));
// console.log(triple(5));
