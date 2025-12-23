function Resposta() {
    let oi = document.getElementById("answer").value.toLowerCase();
    let resposta = document.getElementById("result");

    if (oi === "vela") {
        window.location.href = "https://www.youtube.com/shorts/8GklWzpBtvs";
    } 
    else if (oi === "") {
        resposta.innerHTML = "Por favor, insira uma resposta.";
    }
    else {
        resposta.innerHTML = "Resposta incorreta. Tente novamente!";
    }
}