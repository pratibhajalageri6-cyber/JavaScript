let data=fetch('https://fakestoreapi.com/products')
// async function Handingfetch(params) {
//     try{
//         let result=await(await data).json()
//         console.log(result);
        
//     }catch(err){
//         console.log(err);
//     }
// }
// Handingfetch()

.then((result)=>{
    return result.json()
}).then((finalData)=>{
    console.log(finalData);
    
}).catch((err)=>{
    console.log(err);
    
})