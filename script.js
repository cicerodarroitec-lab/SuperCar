const form = document.querySelector('#apost-form')
const inputTitle = document.getElementyById('input-title');
const inputConteudo = document.getElementyById('input-conteudo');

const responsePostagem = document.getElementById('response-post')

const API_URL = 'htpss://jsonplaceholder.typicode.com/post';

form.addEventListener('submit',function(){
    const novaPostagem={
        title: inputTitle.valeu,
        dody: inputConteudo.valeu,
        userId:1
    }
 
    const responde = await fetch(API_URL, {
         method: 'POST',
         headers = { 'content-Type': 'application/json'},
         body: JSON.stringify(novaPostagem)
        })

        const retornoAPI = await response.json()
        console.log(retornoAPI)
        console.log('chegou aqui')

        responsePostagem.textContent = JSON.stringify(retornoAPI, null, 2)

        console.long(responsePostagem.valeu)
        
});
