// let numbers=[1,2,3,4,5];
// let squares=numbers.map(num=>num*num);
// console.log(squares);


// let names=['khushi','angel','deeyanshi','sanskriti'];
// let uppernames=names.map(name=>name.toUpperCase());
// console.log(uppernames);


// let numbers=[1,2,3,4,5,6,7,8,9,10,11];
// let even=numbers.filter(num=>num%2===0);
// console.log(even);

// let marks=[35,23,45,76,90,12,40,32];
// let pass=marks.filter(mark=>mark>=40);
// console.log(pass);




// let students=[
//     {name:"mohak",marks:85},
//     {name:"chirag",marks:45},
//     {name:"kirti",marks:90}
// ];
// let top=students.filter(student=>student.marks>70);
// console.log(top);



// setTimeout(function(){
//     console.log('Hello after 3 seconds');

// },3000);


// setTimeout(()=>{
//     console.log('welcomeee!!!');
// },2000);



// let timer=setTimeout(()=>{
//     console.log("this will not run");
// },5000);
// clearTimeout(timer);



// let numbers=[1,2,3,4,5];
// let sum=numbers.reduce(function(total,num){
//     return total+num;
// },0);
// console.log(sum);


// let numbers=[1,2,3,4,5,];
// let product=numbers.reduce(function(total,num){
//     return total*num;
// },1);
// console.log(product);


// let fruits=['apple','banana','apple','orange','banana'];
// let count=fruits.reduce(function(acc,fruit){
//     acc[fruit]=(acc[fruit]|0)+1;
//     return acc;

// },{});
// console.log(count);



// let numbers=[1,2,10,55,25,8];
// let max=numbers.reduce(function(a,b){
//     return a>b?a:b;
// });
// console.log(max);



// let numbers=[10,20,30];
// numbers.forEach(function(num){
//     console.log(num);
// });


// let fruits=['apple','banana','orange'];
// fruits.forEach(function(fruit,index){
//     console.log(index+":"+fruit);
// })


// let numbers=[1,2,3,4,5];
// let sum=0;
// numbers.forEach(function(num){
//     sum+=num;
// });
// console.log(sum);
