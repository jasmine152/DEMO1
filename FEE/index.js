// console.log('hello')
// let name="jasmine"
// name[0]='s'

//array
// let num=[1,2,3,"jasmine",3.12];
// num[0]=10;
// num[3]="jas"
// console.log(num)

// let no=[1,2,3];
// let num=no;
// // let num=[1,2,3];
// console.log(no==num);

// function sum(...num){
//       console.log(num);
// }
// sum(10,20,30);
//normal way
// let arr=[10,20,30];
// const a=arr[0];
// console.log(a);

//destructive way
// let arr=[1,2,3,4];
// const[a,b,c,d]=arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// let arr=[10];
// const[a,b=5]=arr;
// console.log(a);
// console.log(b);

// let arr=[1,2,3];
// // const[a,b,c]=arr;
// let arr2=[...arr];

// console.log(arr2);

// let student={
//     name:"jasmine",
//     roll:{
//         n1:"jass",
//         no:17
//     }
// };
// let{name:username,roll:useroll}=student;
// console.log(username);
// console.log(useroll);
// const{roll:{n1}}=student;
// console.log(n1);

// let user={
//     name:"jasmine",
//     age:18
// }
// function identity(user){
//     console.log(user.name,user.age);
// }
// // function identity({name,age}){
// //     console.log(name,age);
// // }
// identity(user);

// let user={
//     name:"jasmine",
//     roll:17
// };
// let userdata=JSON.stringify(user);
// console.log(userdata);

//shallow copy
// let user={name:"bob",age:5};
// let copy={...user};
// copy.name="bowler";
// console.log(user.name);    //bob
// console.log(copy.name);    //bowler


let a=document.getElementById("box");
console.log(a.innerText);
a.innerText="Hello World";
console.log(a.innerText);
// a.innerHTML="<em>hiii</em>";
// console.log(a.innerHTML);

// const box=document.getElementById("box");
// box.style.backgroundColor='blue';
// box.style.marginTop='20px';
// console.log(box.style.backgroundColor);


