// aqui vou colocar todas as opções 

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
// 1 opção (ferramenta de descontos)
//==================================


function calculadoraDeDesconto() {
  
const precoproduto = Number(prompt("Digite o valor do produto:"));            // Use const para valores que não serão reatribuídos.
const porcentagem = Number(prompt("Digite a porcentagem de desconto (%):"));  // Use let quando o valor precisar ser alterado 

  if (precoproduto <=0|| porcentagem <=0 || porcentagem >100){
   alert("digite o preço mais que zero e um desconto entre 0 e 100");}

else { const valorDesconto = (precoproduto * porcentagem) / 100;
      const valorFinal = precoproduto - valorDesconto;

 alert( " seu desconto e de R$" + valorDesconto.toFixed(2)+
"\nPreço final:R$" + valorFinal.toFixed(2)
);
}
}


//===============================
 // calcuadora de parcelas
//=================================

function calculadoraDeParcelas() {
const valorproduto = Number(prompt("Digite o valor do produto"));            
const numeroparcelas = Number(prompt("digite o numero de parcelas"));
const parcelaspagas = Number(prompt("Quantas parcelas já foram pagas?"));

if(valorproduto <=0|| numeroparcelas <=0 || parcelaspagas <0 || parcelaspagas > numeroparcelas){
alert("corrija os valores digitados");}
else{ const valorparcela = valorproduto/numeroparcelas;
      const parcelasfantando = numeroparcelas-parcelaspagas;
alert(
      "o valor de cada parcela e de R$"+ valorparcela.toFixed(2)+
"\n parcelas que faltam:" + parcelasfantando);
}}



//=============================
// simulador de investimento
//=============================

function simuladorinvestimento() {
const valorinicial = Number(prompt("quanto ira investir inicialmente?"));            
const taxamensal = Number(prompt("qual e a taxa de rendimento mensal? (%)"));
const meses = Number(prompt("Quantos messes o dinheiro ficara investido?"));

if(valorinicial<=0|| taxamensal<0||meses<=0){
alert("os dados estão incorretos");}
else{
const montante = valorinicial*(1 + taxamensal / 100)** meses; // ** eleva o fator de rendimento ao número de meses!
const rendimento = montante-valorinicial;

alert("o valor ivestido e de R$"+valorinicial.toFixed(2)+
"\nrendimento estimado R$" + rendimento.toFixed(2)+
"\n total estimado R$" + montante.toFixed(2));
}}


//=========================
//divisor de despesas
//=========================

function divisordedespesas(){
const valorconta =Number(prompt("digite o valor total das contas?"));
const totalpessoas =Number(prompt("digite o numero de pessoas"));

if(valorconta<0||totalpessoas <=0){
alert("voce digitou um valor incorreto!");}
else{
const cadaumirapagar= valorconta/totalpessoas;

alert(" a despesa total e de R$"+valorconta.toFixed(2)+
"\n cada um ira pagar R$"+cadaumirapagar.toFixed(2));
}}



