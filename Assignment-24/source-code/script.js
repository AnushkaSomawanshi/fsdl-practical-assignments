// Q-24: Filterable Image Gallery
function filterImg(c) {
  let items = document.querySelectorAll(".item");
  items.forEach(el => {
    if(c === 'all') el.classList.remove("hide");
    else {
      if(el.classList.contains(c)) el.classList.remove("hide");
      else el.classList.add("hide");
    }
  });
}
