 const numeroSecreto = Math.floor(Math.random() * 100) + 1;
    let intentos = 0;

    function verificar() {
      const valor = parseInt(document.getElementById("entrada").value);
      const mensaje = document.getElementById("mensaje");
      intentos++;

      if (isNaN(valor) || valor < 1 || valor > 100) {
        mensaje.innerText = "ingrese un número entre 1 y 100.";
        mensaje.style.color = "orange";
        return;
      }

      if (valor === numeroSecreto) {
        mensaje.innerText = `¡Correcto! El número era ${numeroSecreto}. Lo lograste en ${intentos} intentos.`;
        mensaje.style.color = "green";
      } else if (valor < numeroSecreto) {
        mensaje.innerText = "El número secreto es más alto.";
        mensaje.style.color = "blue";
      } else {
        mensaje.innerText = "El número secreto es más bajo.";
        mensaje.style.color = "red";
      }
    }