import "./style.css";

const colorShoesImg = document.querySelectorAll("#color-shoes img");
const sizeShoes = document.querySelectorAll("#size-Shoes div");
const favoriteButton = document.getElementById('favorite');
const favoriteSvg = document.querySelectorAll('#favorite svg')[0];
const menu = document.getElementById('menu');
const navigation = document.getElementById('navigation');
const close = document.getElementById('close');

menu.addEventListener("click",(e)=>{
navigation.classList.remove('hidden');
navigation.classList.add('flex');
navigation.classList.add('justify-end');
});

close.addEventListener("click",(e)=>{
navigation.classList.add('hidden');
});


colorShoesImg.forEach((element) => {
  element.addEventListener("click", (e) => {
    colorShoesImg.forEach((el) => {
      el.classList.add("border-transparent");
      el.classList.remove("border-black");
    });
    e.target.classList.add("border-black");
    e.target.classList.remove("border-transparent");
  });
});

sizeShoes.forEach((element) => {
  element.addEventListener("click", (e) => {
    if (!e.target.classList.contains("disabled")) {
      sizeShoes.forEach((el) => {
        el.classList.add("border-(--size-color)");
        el.classList.remove("border-black");
      });
      e.target.classList.add("border-black");
      e.target.classList.remove("border-(--size-color)");
    }
  });
});

favoriteButton.addEventListener("click",()=>{
  favoriteSvg.classList.toggle('favorite');
});

