function login() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("msg");



    if (user === usuarioCorreto && pass === senhaCorreta) {
        msg.style.color = "green";
        msg.textContent = "Login realizado com sucesso!";
        
        // Redireciona após 1 segundo
        setTimeout(() => {
            window.location.href = "home.html";
        }, 1000);
    } else {
        msg.style.color = "red";
        msg.textContent = "Usuário ou senha incorretos!";
    }
}
