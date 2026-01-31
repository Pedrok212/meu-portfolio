const name = document.querySelector('#name');
const email = document.querySelector('#email');
const details = document.querySelector('#details');
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {

    let enviarForm = true;

    if(name.value === '') {
        alert('Nome não foi preenchido.');
        enviarForm = false;
    } 
    if(email.value === '') {
        alert('Email não foi preenchido.');
        enviarForm = false;
      
    } 
    if(details.value === '') {
        alert('Detalhes do projeto não foram preenchidos.');
        enviarForm = false;
    }   

    if (enviarForm) {

    } else {
        e.preventDefault();   

    }
    
    
});

console.log(name, email, details);