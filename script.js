// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let multiplicacaoSalva = localStorage.getItem("ultimaMultiplicacao");
if (multiplicacaoSalva) {
    document.getElementById("resultado").innerHTML = multiplicacaoSalva;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
    document.getElementById('btn-limpar').style.display= 'inline-block'
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}
// função para multiplicar os números
function multiplicar() {
// pegar os dados que o usuario digitou
    let numero1 = document.getElementById("numero1").value.trim();
    let numero2 = document.getElementById("numero2").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    //  Conferir se os campos estão vazios ou não são números
    if (numero1 === "" || isNaN(numero1) || numero2 === "" || isNaN(numero2)) {
        resultado.innerHTML = "Por favor, insira os número para multiplicar❌.";

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // a caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        document.getElementById('btn-limpar').style.display= 'inline-block'
        document.getElementById('numero1').focus(); 
        return; // Para o código aqui se houver erro
    }

    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    // multiplicar os números
    let multiplicacao = Number(numero1) * Number(numero2)

    // exibir o resultado na tela
    resultado.innerHTML =`<strong>${numero1}</strong> * <strong>${numero2}</strong> = <strong>${multiplicacao}</strong>`;
    //  Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimaMultiplicacao", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado
    document.querySelector('.container-resultado').style.display = 'block';
    // mostra o botão de limpar
    document.getElementById('btn-limpar').style.display= 'inline-block'
}
// função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("numero1").value = "";
   document.getElementById("numero2").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = ""
   resultado.style.color = ""
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimaMultiplicacao");
   document.getElementById('numero1').focus();
   document.querySelector('.container-resultado').style.display = 'none';   // esconde caixinha branca
   document.getElementById('btn-limpar').style.display = 'none'             // esconde o botão de limpar
}
// função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");
    let numero1 = document.getElementById("numero1").value.trim();
    let numero2 = document.getElementById("numero2").value.trim();

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // o botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        //  SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo escuro
        if (numero1 === "" || isNaN(numero1) || numero2 === "" || isNaN(numero2)) {
            if (resultado.innerHTML !== "") { // Só muda se já tiver mensagem na tela
                document.body.style.backgroundColor = ""; // Limpa o antigo primeiro
                document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
                resultado.style.color = "#ff8a80"; // Vermelho pastel
            }
        }
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        //  SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo claro
        if (numero1 === "" || isNaN(numero1) || numero2 === "" || isNaN(numero2)) {
            if (resultado.innerHTML !== "") {
                document.body.style.backgroundColor = ""; //  Limpa o antigo primeiro
                document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
                resultado.style.color = "#c62828"; // Vermelho escuro
            }
        }
    }
}