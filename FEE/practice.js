// const y=10;
// console.log(y);
// const arr=[1,2];
// arr.push(4);
// console.log(arr);
// let age=18;
// let result=age>=18?"eligible":"not eligible";
// console.log(result);
// let marks=27;
// if(marks>30){
//     console.log("pass");
// }
// else if(marks=27){
//     console.log("safe");
// }

// // else{
// //     console.log("fail");
// // }


// let day=6;
// switch(day){
//     case 1:
//         console.log("monday");
//         break;
//         case 2:
//             console.log("tuesday");
//             break;
//         case 3:
//             console.log("wednesday");
//             break;
//             default:
//             console.log("none");
//             break;
// }

// let n=7;
// for(let i=0;i<=n;i++){
//     console.log(i);
// }
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }
// const obj={
//     name:"jass",
//     roll:8
// };
// console.log(obj.name);
// // console.log(obj);
// for(let key in obj){
//     console.log(key,obj[key]);
// }
// console.warn("warning message");
// console.error("error occured");
// const user=
// [
//     {name:"ali",age:21},
//     {name:"sara",age:18}
// ];
// console.table(user);

//array
// let number=[1,"two","three","four"];
// console.log(number[0]);

// //obj
// const student = {
//   name: "Ali",
//   age: 21,
//   course: "JavaScript"
// };

// console.log(student.name);

// let a=document.getElementById("change");
// a.innerText="Hello World";            //visible text change
// console.log(a.innerHTML);
// change.style.backgroundColor='blue';
// console.log(change.style.backgroundColor);

// const text=document.getElementById("text");
// function addstyle(){
//     text.classList.add("highlight");
// }
// function removestyle(){
//     text.classList.remove("highlight");
// }
// function togglestyle(){
//     text.classList.toggle("highlight");
// }

// let newDiv=document.createElement("div");
// newDiv.textContent="Hakuna Matata";
// newDiv.setAttribute("id","newDiv");
// document.body.appendChild(newDiv);


// function addItem() {

//   let li = document.createElement("li");

//   li.textContent = "New Item";

//   document.getElementById("list").appendChild(li);
// }
// let button=document.getElementById("btn");
// button.onclick =function(){
//     alert("clicked");
// };

// btn.addEventListener("click",function(){
//                console.log("clicked");
// });
// btn.addEventListener("mouseover", function() {
//    console.log("Mouse Entered");
// });

let button=document.getElementById("btn");
btn.addEventListener("click",function(){
    console.log("clicked");
});
