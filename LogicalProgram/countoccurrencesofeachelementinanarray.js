const arr=['a','b','a','c','b'];
const count=arr.reduce((acc,val)=>{

    acc[val]=(acc[val]||0)+1;
    return acc;
},{})
console.log(count)