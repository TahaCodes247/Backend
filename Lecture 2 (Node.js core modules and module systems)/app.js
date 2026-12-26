

// const fs = require("fs") // CommonJS Module ko load karne ka method in a file
const fsP = require("fs/promises") // for Promise based only
const path = require("node:path")

// console.log("1");

//---------SYNCHRONOUS-----------

// fs.writeFileSync("hello.txt" , "This is synchronous based fs.")
// console.log("data write hoo gya");




//--------CALLBACK-BASED-ASYNCHRONOUS--------

// fs.writeFile("hello.txt" , "This is callback-based asynchronous method" , (err) => {
//     if(err){
//         console.log("Bhai error aa gya");
//     }

//     console.log("data write ho gya");
// })




//--------PROMISE-BASED-ASYNCHRONOUS--------

// (async function writefile(data){
//     try{
//         const data = await fsP.writeFile(
//             "hello.txt",
//             "Hii This is from promise based fs"
//         )
//         console.log("data write ho gya");
//     } catch(error){

//     }
// })()  // IIFE-Immediately Involked Function Expression(Function cant be accessed again)

// writefile();


async function readFile(params) {
    try {
        const data = await fsP.readFile("hello.txt", "utf-8")
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readFile()

// console.log("2");


let student = {
    name: "Taha",
    age: 19,
    gender: "male",
}

async function writeJson() {
    try {
        await fsP.writeFile("student.json", JSON.stringify(student, null, 1))
    } catch (error) {
        console.log(error.message);
    }
}

// writeJson()


async function readFile() {
    try {
        const data = await fsP.readFile("student.json", "utf-8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readFile()


async function appendFile() {
    try {
        //   await fsP.appendFile("student.json" , JSON.stringify(student,null,5))
        await fsP.appendFile("hello.txt", "\nhello bro\n")
    } catch (error) {
        console.log(error.message);
    }
}

// appendFile()


async function deleteFile(path) {

    try {
        await fsP.unlink(path)
    } catch (error) {
        console.log(error.message);
    }

}

// deleteFile("student.json") 

async function createFolder(params) {
    try {
        await fsP.mkdir("media/photo", {
            recursive: true // ek ke baad ek 
        })

        // await fsP.writeFile("media/photo/img.png", "photo")
    } catch (error) {
        console.log(error.message);
    }
}

// createFolder()

async function readFolder() {
    try {
        const data = await fsP.readdir(
            // "media/photo",
            __dirname
        //    { recursive : true}
        )
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readFolder()

// console.log(__dirname);
// console.log(__filename);


async function readUsers(params) {
    try{
        const data = await fsP.readFile(path.join("data" , "user.json"), "utf-8")
        console.log(data);
    }catch(error){
        console.log(error.message);
    }
}

// readUsers()


// console.log(path.join("data" , "user.json")); // path.join is used to avoid conflicts based on the path directory for different operating systems 


// console.log(path.resolve("data" , "user.json")); // gives absolute path 


// console.log(path.basename("media\photo"));


// console.log(path.extname("media\photo\img.png")); // used to extract extension 


// console.log(path.parse("media\photo\img.png"));