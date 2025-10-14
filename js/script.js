const nomeInput = document.querySelector('#nome');
const emailInput = document.querySelector('#email');
const mensagemInput = document.querySelector('#mensagem');
const botao = document.querySelector('.bnt-enviar');


botao.addEventListener('click', (e)=>{
    e.preventDefault();
    let mensagemPronta = new Mensagem(nomeInput.value, emailInput.value, mensagemInput.value);
    let mensagem = mensagemPronta.criarMensagem();
    mensagemPronta.enviar(mensagem);

})