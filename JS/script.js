let descricao = [];
let valor = [];
let quantidade = [];
let total = [];
let adicional = [];
 
function cadastras() {
    let desconto = document.getElementById("descricao").value;
    let valor = Number(document.getElementById("valor").value);
    let quantidade = Number(document.getElementById("quantidade").value);

    if (desconto == ""|| valor <= 0 || quantidade <= 0) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    descricao.push(desconto);
    valor.push(valor);
    quantidade.push(quantidade);

    total.push(valor * quantidade);

    if (total[total.length - 1] <= 3000) {
        adicional.push("isento"); 
    
    } else if (total[total.length - 1] <= 8000) {
        adicional.push ((total[total.length - 1] * 0.05).toFixed(2));
    } else if (total[total.length - 1] <= 12000) {
        adicional.push((total[total.length - 1] * 0.10).toFixed(2));
    }  else if (total[total.length - 1] <= 20000) {

        adicional.push((total[total.length - 1] * 0.15).toFixed(2));
        
        } else {
        
        adicional.push((total[total.length - 1] * 0.20).toFixed(2));
        
        }

        mostrar();

        document.getElementById("descricao").value = "";
        document.getElementById("valor").value = "";
        document.getElementById("quantidade").value = "";
        
}

function mostrar() {
    let tabela = document.getElementById("tabela");

tabela.innerHTML =
"<tr>" +
"<td>Descrição</td>" +
"<td>Valor Unitário</td>" +
"<td>Quantidade</td>" +
"<td>Valor Total</td>" +
"<td>Valor Adicional</td>" +
"</tr>";

for (let i = 0; i < descricao.length; i++) {

tabela.innerHTML +=
"<tr>" +
"<td>" + descricao[i] + "</td>" +
"<td>R$ " + valor[i].toFixed(2) + "</td>" +
"<td>" + quantidade[i] + "</td>" +
"<td>R$ " + total[i].toFixed(2) + "</td>";

if (adicional[i] == "Isento") {

tabela.innerHTML += "<td>Isento</td>";

} else {

tabela.innerHTML += "<td>R$ " + adicional[i] + "</td>";

}

tabela.innerHTML += "</tr>";

}


}