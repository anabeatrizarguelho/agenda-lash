export function mostrarErro(mensagem) {
    Toastify({
        text: mensagem,
        duration: 3000,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        close: true,
        style: {
            background: "#f8d7da",
            color: "#000000",
            borderRadius: "8px",
            border: "solid",
            borderWidth: "2px",
            borderColor: "#D32F2F",
            fontFamily: "Inter",
            fontSize: "14px",
            fontWeight: 400,
         }
    }).showToast();
}

export function mostrarSucesso(mensagem) {
    Toastify({
        text: mensagem,
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: "top",
        position: "center",
        stopOnFocus: true,
        style: {
            background: "#D1E7DD",
            padding: "10px",
            color: "#000000",
            borderRadius: "8px",
            border: "solid",
            borderWidth: "2px",
            borderSize: "1px",
            borderColor: "#16A34A",
            fontFamily: "Inter",
            fontSize: "14px"
         }
    }).showToast();
}