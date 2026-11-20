import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { db, auth } from "../firebase-config.js";
import { mostrarErro } from "./toasts.js";


export default function initAddCliente() {
    const formCliente = document.getElementById('formAddCliente');

    formCliente.addEventListener ('submit', async (event) => {
    event.preventDefault();

    const user = auth.currentUser;
    if (!user) {
        console.log("Usuária não encontrada");
        return
    }

    const nomeCliente = document.getElementById('nome').value.trim();
    const whatsappCliente = document.getElementById('whatsapp').value.trim();
    const dataAtendimento = document.getElementById('dataAtendimento').value.trim();

        try {
            const dadosCliente = await addDoc(collection(db, "clientes"), {
                nome: nomeCliente,
                whatsapp: whatsappCliente,
                dataAtendimento: dataAtendimento,
                userId: user.uid,
                criadoEm: serverTimestamp()
            });
    
            formCliente.reset();
            document.getElementById('meuModal').close();
            
        } catch(error) {
            mostrarErro("Erro ao adicionar cliente.");
            console.log("Não funfou", error);
        }
    })
}

/*
1 - Quando clicar em calvar clientes vai pegar todos os valores
2 - Vai escrever no meu banco(firestore);
3 - Vai criar um card-cliente com as informações salvas no firestore NOME, WHATSAPP e DATA DE ATENDIMENTO, DATA DE RETORNO(calculo) e status;
4 - Um toast de cliente adicionada aparece

*/


// export default function initAddCliente() {
//     const formCliente = document.getElementById('formAddCliente');
    
//     formCliente.addEventListener('submit', (event) => {
//     event.preventDefault();

//     const nomeCliente = document.getElementById('nome');
//     const whatsappCliente = document.getElementById('whatsapp');
//     const dataAtendimento = document.getElementById('dataAtendimento');

//     const resultadoNomeCliente = nomeCliente.value;
//     const resultadoWhatsappCliente = whatsappCliente.value;
//     const resultadoDataAtendimento = dataAtendimento.value;

//     console.log(resultadoNomeCliente, resultadoWhatsappCliente, resultadoDataAtendimento);
// })
// }
