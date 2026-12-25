// console.log("hii");
// console.log(global);

// globalThis.console.log("hello")


// let data = [
//     {
//         Name : "Taha",
//         age : 19,
//         gender : "male"
//     },
//     {
//         Name : "Aryan",
//         age : 25,
//         gender : "male"
//     },
//     {
//         Name : "Priya",
//         age : 18,
//         gender : "Female"
//     },
    
// ]

// console.table(data)

// console.log(process);
// console.log(process.version); // node.js version
// console.log(process.pid); 
// console.log(process.platform); // for windows -> win32 , for macOS -> darwin
// console.log(process.uptime()); // seconds since process is up

// setTimeout(() => {
//     console.log(process.uptime());
// } , 2000)

// console.log(process.arch);


// console.log(process.argv);

// let name = process.argv[2]
// console.log("hi" , `${name}`);

let num1 = Number(process.argv[2])
let operator =  process.argv[3]
let num2 = Number(process.argv[4])

if(operator === "+"){
    console.log(num1 + num2);
}
else if(operator === "-"){
    console.log(num1 - num2);
}
else if(operator === "/"){
    console.log(num1 / num2);
}
else if(operator === "*"){
    console.log(num1 * num2);
}