        const form = document.getElementById("login-form");
        const errorMessage = document.getElementById("error-message");

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const user = document.getElementById("username").value.trim();
            const pass = document.getElementById("password").value.trim();

            if (user === "" || pass === "") {
                errorMessage.textContent = "Preencha todos os campos.";
                errorMessage.style.color = "rgb(255, 80, 80)";
                return;
            }
            if (user === "admin" && pass === "123") {
                errorMessage.style.color = "lightgreen";
                errorMessage.textContent = "Login bem-sucedido!";
                setTimeout(() => {
                    window.location.href = "https://h-h-l-m.github.io/Carometro/"; 
                }, 700);
            } else {
                errorMessage.style.color = "rgb(255, 80, 80)";
                errorMessage.textContent = "Usuario: admin - Senha:123";
            }
        });