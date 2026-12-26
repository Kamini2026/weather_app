// Week 1: layout only. This stops the page reloading when you press Search.
const form = document.querySelector('#search-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
});