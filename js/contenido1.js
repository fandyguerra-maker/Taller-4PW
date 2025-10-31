function crearElemento(tag) {
  return document.createElement(tag)
}

function adicionarTextoATag(texto, tag) {
  tag.innerText = texto
}

function adicionarTagAContenedor(tag, contenedor) {
  contenedor.appendChild(tag)
}

function adicionarTagABody(tag) {
  document.body.appendChild(tag)
}

function crearTagConTexto(tag, texto) {
  const elemento = crearElemento(tag)
  adicionarTextoATag(texto, elemento)
  return elemento;
}

function crearTagConTextoYAgregarABody(tag, texto) {
  const elemento = crearTagConTexto(tag, texto)
  adicionarTagABody(elemento)
}

