let car1 ={
    name :'BMW M4-2024',
    price : 80.325,
    imgUrl : './Picutures/Image_car_BMW.png',
}

let car2 ={
    name :'Dodge Challenger',
    price : 42.001,
    imgUrl : './Picutures/Image_car_Dodge.png',
}

let car3 ={
    name :'Hennessey Venom F5',
    price : 2.1,
    imgUrl : './Picutures/Image_car_Hennessey Venom F5.png',
}


let img = document.querySelector('.product1 img');
img.setAttribute('src' , car1.imgUrl);
let productName = document.querySelector('.product1 .card-title');
productName.innerText = car1.name;
let productPrice = document.querySelector('.product1 .card-text');
productPrice.innerText =  car1.price + '$';


let img2 = document.querySelector('.product2 img');
img2.setAttribute('src' , car2.imgUrl);
let productName2 = document.querySelector('.product2 .card-title');
productName2.innerText = car2.name;
let productPrice2 = document.querySelector('.product2 .card-text');
productPrice2.innerText = car2.price +'$';


let img3 = document.querySelector('.product3 img');
img3.setAttribute('src' , car3.imgUrl);
let productName3 = document.querySelector('.product3 .card-title');
productName3.innerText = car3.name;
let productPrice3 = document.querySelector('.product3 .card-text');
productPrice3.innerText = car3.price + 'm$';

