// //!Synchronous code Execution


// console.log("Program started");

// console.log("program mid");
// for(let i=0;i<45787;i++){
// console.log("Loading.....");
// }
// console.log("Dealing with impData");

// console.log("program ended");

//!Asynchronous code Execution


console.log("Program started");

console.log("program mid");
// let fun=function handingData(){
// // for(let i=0;i<100;i++){
// // console.log("Loading.....");}
// console.log("done with program");

// }
//!SetTimeout
// setTimeout(handingData,5000)


//!ClearTimeout
// clearTimeout(handingData)
// setTimeout(handingData,3000)


//!SetInterval

// setInterval(handingData,5000)
//!claerInterval
// clearInterval(handingData)
// setInterval(handingData,2000)
// setTimeout(()=>{
//     clearInterval(handingData)},6000)

let interval=setInterval(()=>{
    console.log("program....");
    
},1000)
setTimeout(()=>{
    clearInterval(interval)
},5000)
console.log("Dealing with impData");

console.log("program ended");


