const str="Hello World";
const CharCount=str.split("").reduce((acc,char)=>{

    acc[char]=(acc[char]||0)+1
    return acc;
},{})
console.log(CharCount)