const evet = document.getElementById("yesBtn");

evet.addEventListener("click", function(){
    window.location.href = "tsk.html"
})
 const btn = document.getElementById("noBtn");

// Buton sayfa yüklendiğinde rastgele konumda başlasın
function rastgeleKonumla() {
  const maxX = window.innerWidth - btn.offsetWidth;
  const maxY = window.innerHeight - btn.offsetHeight;
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  btn.style.left = `${randomX}px`;
  btn.style.top = `${randomY}px`;
}

// Mouse butonun üstüne gelince kaç
btn.addEventListener("mouseenter", () => {
  const maxX = window.innerWidth - btn.offsetWidth;
  const maxY = window.innerHeight - btn.offsetHeight;

  const offsetX = Math.floor(Math.random() * maxX);
  const offsetY = Math.floor(Math.random() * maxY);

  btn.style.left = `${offsetX}px`;
  btn.style.top = `${offsetY}px`;
});

// Sayfa ilk açıldığında rastgele konumla
window.onload = rastgeleKonumla;
