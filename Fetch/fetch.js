//! Handing Fetch method
//! It is get method
// let data=fetch('',{
//     method:'Get'
// })

// let data=fetch('https://api.github.com/users').then((result)=>{
// // console.log(data);
// return result.json()
// }).then((finalData)=>{
//     console.log(finalData);
    
// }).catch((err)=>{
//     console.log(err);
    
// })

//!modern ways
// let data=fetch('https://api.github.com/users')
// async function Handlingdata() {
//     // let result=await data;
//     // let finalData=await result.json();
//     // console.log(finalData);
//     try{
//         let result=await(await data).json()
//         console.log(result);
//     }catch(err){
//         console.log(err);
//     }
// }
// Handlingdata()

// let data=fetch('https://api.github.com/users')
// async function Handlingdata() {
//     try{
//         let result=await data
//         let result1=await result.json()
//         console.log(result1);
//     }catch(err){
//         console.log(err);
//     }
// }
// Handlingdata()


let data=fetch('https://api.github.com/users')
.then((result)=>{
    return result.json()
}).then((finalData)=>{
    console.log(finalData);
    
}).catch((err)=>{
    console.log(err);
    
})