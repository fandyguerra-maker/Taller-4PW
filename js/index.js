function crearLineaTexto(etiqueta, texto, mostrarEn = document.body) {
    let linea = document.createElement(etiqueta);
    linea.innerHTML = texto;
    mostrarEn.appendChild(linea);
}

function crearEnlace(texto, url, contenedor) {
    
    let lista = document.createElement("ul");
    let item = document.createElement("li");
    let enlace = document.createElement("a");

    
    enlace.href = url;
    enlace.textContent = texto;

    
    item.appendChild(enlace);
    lista.appendChild(item);

    
    contenedor.appendChild(lista);
}
function crearBotonVolver() {
   
    const boton = document.createElement("button");
    boton.textContent = "⬅ Volver al menú principal";

    boton.style.backgroundColor = "#007bff";
    boton.style.color = "white";
    boton.style.border = "none";
    boton.style.padding = "10px 15px";
    boton.style.borderRadius = "8px";
    boton.style.cursor = "pointer";
    boton.style.marginTop = "20px";
    boton.style.display = "block"; 
    boton.style.marginLeft = "auto";
    boton.style.marginRight = "auto";

    boton.addEventListener("click", function() {
        window.location.href = "../index.html"; 
    });

    document.body.appendChild(boton);
}

