const cards = document.querySelectorAll(
'.card,.project-card'
);

window.addEventListener('scroll',()=>{

cards.forEach(card=>{

const position = card.getBoundingClientRect().top;

const screenPosition =
window.innerHeight/1.2;

if(position < screenPosition){

card.classList.add('show');

}

});

});

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

anchor.addEventListener('click', function(e){

e.preventDefault();

document.querySelector(
this.getAttribute('href')
).scrollIntoView({
behavior:'smooth'
});

});

});