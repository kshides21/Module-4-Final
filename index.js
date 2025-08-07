const loadingSpinnerHome = document.getElementById('home__loading--spinner');

function onSearchHome() {
  loadingSpinnerHome.style.display = "block";
  setTimeout(() => {
  window.location.replace("http://127.0.0.1:5500/scientists.html#features");
  loadingSpinnerHome.style.display = "none";
}, 1200);
}

function notAFeature() {
    alert("This feature has not been implemented.");
}

function openMenu() {
  document.body.classList += " menu--open"
}

function closeMenu() {
  document.body.classList.remove('menu--open')
}