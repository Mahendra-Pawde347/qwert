//globla variable
const globalvarible="I am global";
console.log(globalvarible);

function demonstrate(){

    const functionvariable="I am function variable";

    {
      const blockvariableconst="I am const inside block";
      let blockvariablelet="I am let inside block";
      var blockvariablevar="I am var inside block";

    
    console.log('*** Inside block***');
    console.log(globalvarible);
    console.log(functionvariable);
    console.log(blockvariableconst);
    console.log(blockvariablelet);
    console.log(blockvariablevar);
    }

    console.log("Outside block, inside function:");
    console.log(globalvarible);
    console.log(functionvariable);
    console.log(blockvariableconst);
    console.log(blockvariablelet);
    console.log(blockvariablevar);

}
demonstrate();

console.log("**Outside Function**")

console.log(globalvarible);
    console.log(functionvariable);
    console.log(blockvariableconst);
    console.log(blockvariablelet);
    console.log(blockvariablevar);
