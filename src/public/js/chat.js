// INSTANCIAMOS EL SOCKET

// CAPTURAMOS EL ID AL CONECTARSE

// CAPTURAMOS EL EVENTO DEL SUBMIT Y DENTRO EMITIMOS UN EVENTO PARA EL
// SOCKET DEL SERVIDOR
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const message = document.querySelector("input").value;

    document.querySelector("input").value = "";
})

// CREAMOS LA ESCUCHA DEL EVENTO DEL MENSAJE DEL SERVIDOR PARA CAPTURAR
// LOS MENSAJES DE LOS DEMÁS USUARIOS Y RENDERIZARLOS EN TIEMPO REAL
// VAMOS A RECIBIR EL ID DEL USUARIO QUE ENVIA EL MENSAJE Y ASI SABREMOS
// COMO RENDERIZAR LOS MENSAJES CORRECTAMENTE (ver estilos)

// // ESCUCHAMOS CUANDO UN NUEVO USUARIO SE CONECTA
// clientSocket.on("new-user-connected", (id) => {
//     Swal.fire({
//         text: `Nuevo participante: ${id}`,
//         toast: true,
//         position: 'top-right',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//         icon: 'info'
//     });
// });
