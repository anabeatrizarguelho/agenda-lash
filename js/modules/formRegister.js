import { registerUser } from "./auth.js";

export default function initFormRegister() {
    const form = document.getElementById('formRegister')

    if (!form)
        return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        try {
            const user = await registerUser(email,senha);
            mostrarSucesso("Conta criada com sucesso!")
        } catch (error) {
            error.code === "auth/network-request-failed"
            mostrarErro("Sem conexão. Verifique a sua internet")
        };
    })
}