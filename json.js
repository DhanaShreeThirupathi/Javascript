//json (Javascript object notation) is a lightweight data interchange format
//that is easy for human to read and write and easy for machinr to parse and generate...

//! Advantages of JSON:
//? Human-Readable:L
// JSONs structure is easy for developers to understand and write

//? Lightweight:
// JSON is a minimal format that reduces the size of data being transmitted

//?Language-Independent:
// JSON can be used with many programming language including javascript, python, ruby, java, etc..


let person = {
    personname : "rohit",
    age : 35,
    city : "chennai",
    isplayer : true

}

console.log(person)

//! json.stringify()
// this method is used to convert any javascript object into json

let joindata = JSON.stringify(person)
console.log(joindata)
console.log(typeof joindata)

//!json.parse()
// test is used to convert any join into javascript object

let ob1 = JSON.parse(joindata)
console.log(ob1)
console.log(typeof ob1)

