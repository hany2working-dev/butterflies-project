const hiddenText = document.querySelector('.contaE')

const shB = document.querySelector('.button');
const show = document.querySelector('.button2');


shB.addEventListener('click', function(){
    hiddenText.style.display ='block';
});
show.addEventListener('click', function(){
    hiddenText.style.display ='none';
});

 
