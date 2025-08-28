
document.getElementById("contactForm").addEventListener("submit", function(event){
  event.preventDefault();
  document.getElementById("formResponse").innerHTML = '<div class="alert alert-success">Mensagem enviada com sucesso!</div>';
  this.reset();
});
