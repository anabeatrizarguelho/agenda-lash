import { db } from "../firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export async function salvarCliente(uid, { nome, whatsapp, dataAtendimento}) {
    const referencia = collection(db, "usuarios", uid, "clientes");

    const docRef = await addDoc(referencia, {
        nome,
        whatsapp,
        dataAtendimento,
        criadoEm: serverTimestamp()
    });

    return docRef.id;
}