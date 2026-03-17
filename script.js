document.getElementById("contactForm").addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    if(nome && email && mensagem){
        document.getElementById("feedback").textContent = "Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.";
        document.getElementById("feedback").style.color = "green";
        this.reset();
    } else {
        document.getElementById("feedback").textContent = "Por favor, preencha todos os campos.";
        document.getElementById("feedback").style.color = "red";
    }
});