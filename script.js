// SELECIONA O FORMULÁRIO PELO ID
const formulario = document.getElementById("formulario");



// ADICIONA EVENTO DE ENVIO NO FORMULÁRIO
formulario.addEventListener("submit", function(event) {

  // IMPEDE O RECARREGAMENTO DA PÁGINA
  event.preventDefault();



  // CAPTURA OS VALORES DIGITADOS NOS CAMPOS
  const nome = document.getElementById("nome").value;

  const email = document.getElementById("email").value;

  const mensagem = document.getElementById("mensagem").value;



  // VERIFICA SE EXISTEM CAMPOS VAZIOS
  if (nome === "" || email === "" || mensagem === "") {

    alert("Preencha todos os campos!");

    return;
  }



  // VALIDAÇÃO SIMPLES DE EMAIL
  if (!email.includes("@")) {

    alert("Digite um email válido!");

    return;
  }



  // MENSAGEM DE SUCESSO
  alert("Mensagem enviada com sucesso!");



  // LIMPA OS CAMPOS APÓS O ENVIO
  formulario.reset();

});