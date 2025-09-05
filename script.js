function calcularMedia(nome) {
  let n1 = parseFloat(document.getElementById(nome.toLowerCase() + "1").value);
  let n2 = parseFloat(document.getElementById(nome.toLowerCase() + "2").value);
  let n3 = parseFloat(document.getElementById(nome.toLowerCase() + "3").value);

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    document.getElementById("resultado" + nome).innerText = "Preencha todas as notas!";
    return;
  }

  let media = (n1 + n2 + n3) / 3;
  let status = media >= 7 ? "Aprovado ✅" : "Reprovado ❌";

  document.getElementById("resultado" + nome).innerText =
    `Média: ${media.toFixed(2)} - ${status}`;
}
