function enviarWhats(mensagem) {
  const numero = "5581992532176"; // coloca seu número real
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}