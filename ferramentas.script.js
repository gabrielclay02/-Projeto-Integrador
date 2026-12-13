//==========================================//
// aqui vou colocar todas as opções (switch)
//=========================================//

function iniciarferramenta(ferramenta) {
  switch (ferramenta) {
    case "desconto":
      calculadoraDeDesconto();
      break;
 
case "parcelas":
      calculadoraDeParcelas();
       break; 

case "investimento":
      simuladorinvestimento();
       break;

case "despesas":
      divisordedespesas();
       break;}}


//==================================
// 1 opção (calculadora de descontos)
//==================================

function calcularPrecoComDesconto(preco, percentual) {
  const desconto = (preco * percentual) / 100;
  return preco - desconto;}

function calculadoraDeDesconto() {
const precoproduto = Number(prompt("Digite o valor do produto:"));
const porcentagem = Number(prompt("Digite a porcentagem de desconto (%):"));

if (isNaN(precoproduto) || isNaN(porcentagem) || precoproduto <= 0 || porcentagem < 0 || porcentagem > 100) 

{alert("Digite um preço maior que zero e um desconto entre 0 e 100.");}
 else {const valorFinal = calcularPrecoComDesconto(precoproduto, porcentagem);
 const valorDesconto = precoproduto - valorFinal;

 alert("Preço original: R$ " + precoproduto.toFixed(2) +
      "\nDesconto aplicado: " + porcentagem + "%" +
      "\nSeu desconto é de R$ " + valorDesconto.toFixed(2) +
      "\nPreço final: R$ " + valorFinal.toFixed(2)
    );}}



//===============================
// 2 calculadora de parcelas
//=================================

function calcularValorParcela(total, parcelas) {
  return total / parcelas;
}

function calculadoraDeParcelas() {
  const valorproduto = Number(prompt("Digite o valor total da compra:"));
  const numeroparcelas = Number(prompt("Digite o número de parcelas:"));

  if (isNaN(valorproduto) || isNaN(numeroparcelas) || valorproduto <= 0 || numeroparcelas <= 0 || !Number.isInteger(numeroparcelas)) {
    alert("Corrija os valores digitados!");
  } else {
    const valorparcela = calcularValorParcela(valorproduto, numeroparcelas);

    alert(
      "Valor total da compra: R$ " + valorproduto.toFixed(2) +
      "\nQuantidade de parcelas: " + numeroparcelas +
      "\nO valor de cada parcela é de R$ " + valorparcela.toFixed(2)
    );}}



//=============================
// 3. simulador de investimento
//=============================

function simuladorinvestimento() {
  const valorInicial = Number(prompt("Quanto irá investir inicialmente? (R$)"));
  const aporteMensal = Number(prompt("Digite o valor do aporte mensal (R$):"));
  const taxaMensal = Number(prompt("Qual é a taxa de rendimento mensal? (%)"));
  const meses = Number(prompt("Quantos meses o dinheiro ficará investido?"));

  if (
    isNaN(valorInicial) || isNaN(aporteMensal) || isNaN(taxaMensal) || isNaN(meses) ||
    valorInicial <= 0 || aporteMensal < 0 || taxaMensal < 0 || meses <= 0
  ) {
    alert("Os dados estão incorretos! Verifique os valores informados.");
  } else {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let i = 1; i <= meses; i++) {
      saldo = saldo + (saldo * taxaDecimal);
      saldo = saldo + aporteMensal;
    }

    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldo - totalInvestido;

    alert(
      "Saldo final: R$ " + saldo.toFixed(2) +
      "\nTotal investido: R$ " + totalInvestido.toFixed(2) +
      "\nRendimento obtido: R$ " + rendimentoObtido.toFixed(2)
    );}}



// ==========================================
// 4. DIVISOR DE DESPESAS (ENTREGA 2 - ARRAYS E OBJETOS)
// ==========================================


function calcularTotalDespesas(listaDespesas) 
{let total = 0;
for (let i = 0; i < listaDespesas.length; i++) 
{total += listaDespesas[i].valor;}
return total;}

function divisordedespesas() {
  const despesas = []; // Array para guardar os objetos
  let continuar = true;

  do {
    const descricao = prompt("Digite a descrição da despesa (ex: Almoço, Mercado):");

    if (!descricao || descricao.trim() === "") {
      alert("Descrição inválida! Informe o nome da despesa.");
    } else {
      const valor = Number(prompt("Digite o valor de '" + descricao + "' (R$):"));

 if (isNaN(valor) || valor <= 0) {
    alert("Valor inválido! Digite um número maior que zero.");} 
else {
        
// Objeto com descrição e valor
   
  const novaDespesa = {
  descricao: descricao.trim(),
  valor: valor };
  despesas.push(novaDespesa);}}

continuar = confirm("Deseja informar outra despesa?");
  } while (continuar);

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi cadastrada.");
    return;
  }

  const totalPessoas = Number(prompt("Digite a quantidade de pessoas:"));

  if (isNaN(totalPessoas) || totalPessoas <= 0 || !Number.isInteger(totalPessoas)) {
    alert("Quantidade de pessoas inválida!");
    return;
  }

  const totalDespesas = calcularTotalDespesas(despesas);
  const valorPorPessoa = totalDespesas / totalPessoas;

  let detalhamento = "Detalhamento das despesas:\n";
  for (let i = 0; i < despesas.length; i++) {
    detalhamento += "- " + despesas[i].descricao + ": R$ " + despesas[i].valor.toFixed(2) + "\n";
  }

  alert(detalhamento + "\nTotal das despesas: R$ " + totalDespesas.toFixed(2) +
    "\nQuantidade de pessoas: " + totalPessoas +
    "\nValor por pessoa: R$ " + valorPorPessoa.toFixed(2)
  );
}



