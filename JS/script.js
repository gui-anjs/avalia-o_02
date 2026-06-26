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
        adicional.push 
    }

}