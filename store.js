let products=[

{name:"Shavi",price:120,image:"https://images.unsplash.com/photo-1617196034736-26c5f7b1f3e6"},

{name:"Mirchi Powder",price:180,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950"},

{name:"Masala",price:200,image:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d"},

{name:"Harbara Dal",price:90,image:"https://images.unsplash.com/photo-1585238342028-4d1eac5f2f95"},

{name:"Mung Dal",price:110,image:"https://images.unsplash.com/photo-1615485737452-91c8c3d2a9a4"},

{name:"Tur Dal",price:140,image:"https://images.unsplash.com/photo-1625944191907-3b3cfc3dc4c4"},

{name:"Uddid Dal",price:150,image:"https://images.unsplash.com/photo-1604908177522-4293f25b0a2f"},

{name:"Kurdai Chick",price:80,image:"https://images.unsplash.com/photo-1613141411244-0e4ac25978c4"},

{name:"Papad",price:100,image:"https://images.unsplash.com/photo-1625937286074-9ca519d31c41"},

{name:"Suntawda",price:120,image:"https://images.unsplash.com/photo-1604908554025-8a0f13e6c857"}

]

let cart=[]

function showProducts(){

let html=""

products.forEach((p,i)=>{

html+=`

<div class="product">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>

<button onclick="addCart(${i})">Add To Cart</button>

</div>

`

})

document.getElementById("products").innerHTML=html

}

function addCart(i){

cart.push(products[i])

document.getElementById("count").innerText=cart.length

}

showProducts()