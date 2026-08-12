let str2="Ganesh";
let rev=""; 
for(let i=str2.length-1;i>=0;i--)
{
 //rev+=str2[i];//rev=rev+str2[i];//""+m//ma/mad/mada/madam
 //rev=rev.concat(str2[i]);
 rev= rev+str2.charAt(i);
 console.log(rev);
}
console.log("rev:",rev);
if(str2==rev)
{
 console.log("palindrome");
}
else
{ 
 console.log("not a palindrome");
}