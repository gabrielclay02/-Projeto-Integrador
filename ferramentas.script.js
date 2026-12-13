// ===================
// FUNÇÕES DE CÁLCULO
// =====================
function calcularPrecoComDesconto(preco, percentual) {
  const desconto = (preco * percentual) / 100;
  return preco - desconto;}

function calcularValorParcela(total, parcelas) {
  return total / parcelas;}

function calcularTotalDespesas(listaDespesas) {
let total = 0;
for (let i = 0; i < listaDespesas.length; i++) {
total += listaDespesas[i].valor;}
 return total;}


// ==========================================
// 1. CALCULADORA DE DESCONTOS (DOM + EVENTOS)
// ==========================================
const formDesconto = document.getElementById("form-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");

formDesconto.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const precoOriginal = Number(document.getElementById("preco-original").value);
  const percentual = Number(document.getElementById("percentual-desconto").value);

  if (isNaN(precoOriginal) || isNaN(percentual) || precoOriginal <= 0 || percentual < 0 || percentual > 100) {
    resultadoDesconto.classList.add("erro");
    resultadoDesconto.innerHTML = "<p>Digite um preço maior que zero e um desconto entre 0% e 100%.</p>";
    return;
  }

  resultadoDesconto.classList.remove("erro");
  const valorFinal = calcularPrecoComDesconto(precoOriginal, percentual);
  const valorEconomizado = precoOriginal - valorFinal;

  resultadoDesconto.innerHTML =
    "<p><strong>Preço original:</strong> R$ " + precoOriginal.toFixed(2) + "</p>" +
    "<p><strong>Desconto (" + percentual + "%):</strong> R$ " + valorEconomizado.toFixed(2) + "</p>" +
    "<p><strong>Preço final:</strong> R$ " + valorFinal.toFixed(2) + "</p>";});

// ==========================================
// 2. CALCULADORA DE PARCELAS (DOM + EVENTOS)
// ==========================================


const formParcelas = document.getElementById("form-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

formParcelas.addEventListener("submit", function (evento) {
evento.preventDefault();

 const valorCompra = Number(document.getElementById("valor-compra").value);
 const qtdParcelas = Number(document.getElementById("qtd-parcelas").value);

 if (isNaN(valorCompra) || isNaN(qtdParcelas) || valorCompra <= 0 || qtdParcelas <= 0 || !Number.isInteger(qtdParcelas)) {
resultadoParcelas.classList.add("erro");
resultadoParcelas.innerHTML = "<p>Informe um valor válido e uma quantidade inteira de parcelas maior que zero.</p>";
 return;}

 resultadoParcelas.classList.remove("erro");
 const valorParcela = calcularValorParcela(valorCompra, qtdParcelas);

  resultadoParcelas.innerHTML =
  "<p><strong>Valor total:</strong> R$ " + valorCompra.toFixed(2) + "</p>" +
   "<p><strong>Quantidade de parcelas:</strong> " + qtdParcelas + "</p>" +
   "<p><strong>Valor de cada parcela:</strong> R$ " + valorParcela.toFixed(2) + "</p>";
});


// ==========================================
// 3. SIMULADOR DE INVESTIMENTOS (DOM + EVENTOS)
// ==========================================
const formInvestimento = document.getElementById("form-investimento");
const resultadoInvestimento = document.getElementById("resultado-investimento");

formInvestimento.addEventListener("submit", function (evento) {
evento.preventDefault();

 const valorInicial = Number(document.getElementById("valor-inicial").value);
 const aporteMensal = Number(document.getElementById("aporte-mensal").value);
 const taxaMensal = Number(document.getElementById("taxa-mensal").value);
 const meses = Number(document.getElementById("meses-investimento").value);

if (isNaN(valorInicial) || isNaN(aporteMensal) || isNaN(taxaMensal) || isNaN(meses) ||
   valorInicial <= 0 || aporteMensal < 0 || taxaMensal < 0 || meses <= 0 ||Number.isInteger(meses)
  ) 
{resultadoInvestimento.classList.add("erro");
resultadoInvestimento.innerHTML = "<p>Verifique os valores informados. O investimento inicial e os meses devem ser maiores que zero.</p>";
return;}

 resultadoInvestimento.classList.remove("erro");
 let saldo = valorInicial;
 const taxaDecimal = taxaMensal / 100;

 for (let i = 1; i <= meses; i++) {
 saldo = saldo + (saldo * taxaDecimal);
 saldo = saldo + aporteMensal;}

 const totalInvestido = valorInicial + (aporteMensal * meses);
 const rendimentoObtido = saldo - totalInvestido;

 resultadoInvestimento.innerHTML =
 "<p><strong>Saldo final:</strong> R$ " + saldo.toFixed(2) + "</p>" +
 "<p><strong>Total investido:</strong> R$ " + totalInvestido.toFixed(2) + "</p>" +
 "<p><strong>Rendimento obtido:</strong> R$ " + rendimentoObtido.toFixed(2) + "</p>";
});


// ==========================================
// 4. DIVISOR DE DESPESAS (ARRAYS + OBJETOS + DOM)
// ==========================================
const despesas = [];

const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const listaDespesasEl = document.getElementById("lista-despesas");
const inputQtdPessoas = document.getElementById("qtd-pessoas");
const resultadoDespesas = document.getElementById("resultado-despesas");

function atualizarInterfaceDespesas() {
  listaDespesasEl.innerHTML = "";

  for (let i = 0; i < despesas.length; i++) {
  const item = document.createElement("li");

  const texto = document.createElement("span");
    texto.textContent = despesas[i].descricao + ": R$ " + despesas[i].valor.toFixed(2);

 const btnRemover = document.createElement("button");
 btnRemover.type = "button";
 btnRemover.textContent = "Remover";
 btnRemover.className = "btn-remover";

  btnRemover.addEventListener("click", function () {
  despesas.splice(i, 1);
  atualizarInterfaceDespesas(); });

  item.appendChild(texto);
  item.appendChild(btnRemover);
    listaDespesasEl.appendChild(item); }

  if (despesas.length === 0) {
    resultadoDespesas.classList.remove("erro");
    resultadoDespesas.innerHTML = "<p>Nenhuma despesa cadastrada.</p>";
    return;}

 const qtdPessoas = Number(inputQtdPessoas.value);

 if(isNaN(qtdPessoas) || qtdPessoas <= 0 || !Number.isInteger(qtdPessoas)) {
   resultadoDespesas.classList.add("erro");
   resultadoDespesas.innerHTML = "<p>Informe uma quantidade válida de pessoas (mínimo 1).</p>";
   return;
  }

  resultadoDespesas.classList.remove("erro");
  const totalDespesas = calcularTotalDespesas(despesas);
  const valorPorPessoa = totalDespesas / qtdPessoas;

  resultadoDespesas.innerHTML =
    "<p><strong>Total das despesas:</strong> R$ " + totalDespesas.toFixed(2) + "</p>" +
    "<p><strong>Quantidade de pessoas:</strong> " + qtdPessoas + "</p>" +
    "<p><strong>Valor por pessoa:</strong> R$ " + valorPorPessoa.toFixed(2) + "</p>";
}

formAdicionarDespesa.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const inputDescricao = document.getElementById("descricao-despesa");
  const inputValor = document.getElementById("valor-despesa");

  const descricao = inputDescricao.value.trim();
  const valor = Number(inputValor.value);

  if (descricao === "" || isNaN(valor) || valor <= 0) {
    resultadoDespesas.classList.add("erro");
    resultadoDespesas.innerHTML = "<p>Informe uma descrição válida e um valor maior que zero.</p>";
    return;
  }

  despesas.push({
    descricao: descricao,
    valor: valor
  });

  inputDescricao.value = "";
  inputValor.value = "";
  inputDescricao.focus();

  atualizarInterfaceDespesas();
});

inputQtdPessoas.addEventListener("input", atualizarInterfaceDespesas);



