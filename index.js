
const firstName = "Adonis";
const lastName = "Canton";
const age = 23;

/* Testing js node creation out
const container = document.querySelector("main");
const test = document.createElement("section");
test.classList.toggle("test");
test.textContent = "Archie is very smelly";
test.setAttribute('style', 'color: red; background-color: black');
container.appendChild(test);

const testtwo = document.createElement("p");
testtwo.classList.toggle('testtwo');
testtwo.textContent = "And GAY";
testtwo.setAttribute('style', 'color: blue');
test.appendChild(testtwo);

const button = document.querySelector(".btn");
button.addEventListener('click', function(e) {
    alert(e.target);
    e.target.setAttribute('style', 'color: red; background-color: purple');
})
*/

const button = document.querySelector(".btn");
button.addEventListener('click', function(e) {
    e.target.setAttribute('style', 'color: red; background-color: purple');
})