// let url="https://jsonplaceholder.typicode.com/posts"
// let prom=fetch(url)
// prom
// .then((res)=>{
//     console.log(res);
//     }) 
// .then((data)=>{
//     console.log(data);   
    
// })





// let a={
//    " name":"rama",
// //    " id":12,
// //     "age":23
// // }
// // let b=JSON.parse(a)
// // console.log(b);


// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((res)=>{
//     return res.json()
// })
// .then((data)=>{
// //     for(let i=0;i<=data.length-1;i++){
// //         console.log(data[i]);
        
// //  }
//     // for(let a of data){
//     //     console.log(a);
        
//     // }
    
//  data.forEach((cv) => {
//         console.log(cv.title);      
//     });
// })

// let res=""
// fetch("https://fakestoreapi.com/products")
// .then((res)=>{
//     return res.json()
// }).then((data)=>{
//      data.forEach((cv)=>{
//     //    console.log( cv.category);
//     //   console.log( cv.price)
//     //   console.log( cv.image)
//     res+=`<div>
//     <h1> Title:${cv.title}</h1>
//     <img src="${cv.image}" />
//     </div>`;
//      });
//      document.getElementById("output").innerHTML=res;
//     })

let res = "";
fetch("https://fakestoreapi.com/products")
.then((res) => {
    return res.json();
})
.then((data) => {
    data.forEach((cv) => {
        res += `<div>
            <img src="${cv.image}" />
            <h1>${cv.title}</h1>
              <h3>Price:${cv.price}</h3>
            <button>Buy Now</button>
        </div>`;
    });
    document.getElementById("output").innerHTML = res;
});