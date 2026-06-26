let descricao = [];
let valor = [];
let quantidade = [];
let total = [];
let adicional = [];

function cadastrar() {

let desc = document.getElementById("descricao").value;
let val = Number(document.getElementById("valor").value);
let qtd = Number(document.getElementById("quantidade").value);

if (desc == "" || val <= 0 || qtd <= 0) {
alert("Preencha todos os campos.");
return;
}

descricao.push(desc);
valor.push(val);
quantidade.push(qtd);

let resultado = val * qtd;

total.push(resultado);

if (resultado <= 3000) {

adicional.push("Isento");

} else if (resultado <= 8000) {

adicional.push((resultado * 0.05).toFixed(2));

} else if (resultado <= 12000) {

adicional.push((resultado * 0.10).toFixed(2));

} else if (resultado <= 20000) {

adicional.push((resultado * 0.15).toFixed(2));

} else {

adicional.push((resultado * 0.20).toFixed(2));

}

mostrar();

document.getElementById("descricao").value = "";
document.getElementById("valor").value = "";
document.getElementById("quantidade").value = "";

}

function mostrar() {

let tabela = document.getElementById("tabela");

tabela.innerHTML = "";

tabela.innerHTML += "<tr>";
tabela.innerHTML += "<td>Descrição</td>";
tabela.innerHTML += "<td>Valor Unitário</td>";
tabela.innerHTML += "<td>Quantidade</td>";
tabela.innerHTML += "<td>Valor Total</td>";
tabela.innerHTML += "<td>Valor Adicional</td>";
tabela.innerHTML += "</tr>";

for (let i = 0; i < descricao.length; i++) {

tabela.innerHTML += "<tr>";

tabela.innerHTML += "<td>" + descricao[i] + "</td>";

tabela.innerHTML += "<td>R$ " + valor[i].toFixed(2) + "</td>";

tabela.innerHTML += "<td>" + quantidade[i] + "</td>";

tabela.innerHTML += "<td>R$ " + total[i].toFixed(2) + "</td>";

if (adicional[i] == "Isento") {

tabela.innerHTML += "<td>Isento</td>";

} else {

tabela.innerHTML += "<td>R$ " + adicional[i] + "</td>";

}

tabela.innerHTML += "</tr>";

}

}