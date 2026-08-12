let arr =[1,2,3,4,5,6];
arr.push(9,7);
console.log(arr);
arr.pop();
console.log(arr);

let f = arr.shift();//remove array first element
console.log(f);
console.log(arr);

arr.unshift(9);//add nine at first index
console.log(arr);

let a =[1,2,3,4];
let b =[6,7,8,9];
let c = a.concat(b);
console.log(a,b,c);

let s = c.join("@")
console.log(s);

let d= c.join("")
console.log(d);

c.reverse();
console.log(c);
console.log(c.indexOf(4));

let arr2 = [1,2,3,4,5,6];
console.log(arr2.slice(2,5))//find array in between

arr2.splice(2 , 2 ,11);//adding eleement remmoving element
console.log(arr2);
