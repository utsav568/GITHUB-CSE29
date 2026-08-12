let a = [1,2,3,4,"sanket",false , 11];
console.log(a);
 
let b = new Array("abc" ,"def" , "dde");
console.log(b);
let n = b.length;
for(let i=0; i<n; i++){
     console.log(b[i])
 }
 a[1] =3;
 let x = a.length;
 for(let i=0;i<x;i++){
    console.log(a[i]);
 }