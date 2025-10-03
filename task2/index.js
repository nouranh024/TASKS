let container = document.querySelector(".container");
let showPhones = () => {
  phones.forEach((el, index) => {
    let card = `
<div class="card" style="width: 18rem;">
  <img src="${el.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${el.title}</h5>
    <p class="card-text">Price : ${el.price} $</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
`;
    container.innerHTML += card;
  });
};
showPhones();
