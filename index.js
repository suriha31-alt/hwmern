// let a=10;
// let b=20;
// console.log(typeof a);
// console.log(a);
// if(a>10 && b<30){
//     console.log("Condition is true");
// }  
// else{
//     console.log("Condition is false");
// }   
// let c=true;
// console.log(typeof c);
// console.log(c);
// let d="Hello";
// console.log(typeof d);
// console.log(d);
// let e=null;
// console.log(typeof e);
// console.log(e);
// function add(x,y){
//     return x+y;
// }       
// add(5,10);
// console.log(add(5,10));
// let user=function(name,age){
//     return "Name: "+name+" Age: "+age;
// }   
// console.log(user("John",25));
// let user2=(name,age)=>"Name: "+name+" Age: "+age;
// console.log(user2("Alice",30));
// function add(x,y){
//     return x+y;
// }
// let result=add(5,10);
// console.log(result);    
// let add1= function(x,y){
//     return x+y;
// }
// let result1=add1(15,20);
// console.log(result1);    
// let add2=(x,y)=>x+y;
// let result2=add2(25,30);
// console.log(result2);
// function subract(x,y){
//     return x-y;
// }
// let result3=subract(20,10);
// console.log(result3);
// let subract1=function(x,y){
//     return x-y;
// }
// let result4=subract1(30,15);
// console.log(result4);
// let subract2=(x,y)=>x-y;
// let result5=subract2(50,25);
// console.log(result5);
// let fun1=(n,a)=>`name is ${n} and age is ${a}`;
// // fun1("suriha",30);
// console.log(fun1("suriha",30));
// setInterval(()=>{
// console.log("hello");
// },10000);
// let userdetails={name:"John",age:25};
// console.log(userdetails.name);
// console.log(userdetails.age);
let arr=[10,20,30,90,100,40,50,60,70,80];
let result=arr.map((value)=>{
    return value+2;
});
console.log(result);
let result1=arr.filter((value)=>{
    return value>3;
}   
);
console.log(result1);
let result2=arr.reduce((accumulator,value)=>{
    return accumulator+value;
}
);
console.log(result2);
let arr2=[...arr,43,33];
console.log(arr2);
