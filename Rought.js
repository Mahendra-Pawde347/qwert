class student{

constructor(name,age){
    this._name=name;
    this._age=age
}
get name(){
   return this._name;
}
set name(value){
this._name=value

}
get age(){

    return this._age;
}
set age(value2){
this._age=value2;

}


}
const s1=new student("Anurag","27")
console.log(s1.name,s1.age);