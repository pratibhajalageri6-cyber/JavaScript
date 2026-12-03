let userInfo={
    first_name:"somu",
    last_name:"raj",
    height:189,
    age:29,
    flag:false
}

//!JSON.stringify()-->which helps us to convert javascript object to Json data

let JSONData=JSON.stringify(userInfo)
// console.log(JSONData);

console.log(typeof JSONData);
console.log(JSONData.first_name);

//! Json.parse()--> which helps us to convert JSON Data to js object
let ConvertedData=JSON.parse(JSONData)
console.log(ConvertedData);
console.log(ConvertedData.first_name);

