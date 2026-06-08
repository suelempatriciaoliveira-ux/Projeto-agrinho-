// Função para interatividade da Jornada do Alimento
function mostrarEtapa(etapa) {
    const caixaTexto = document.getElementById('conteudo-etapa');
    
    const textos = {
        'plantio': '🚜 <strong>1. Plantio:</strong> O agricultor cuida do solo, escolhe sementes de qualidade e planta respeitando o ciclo da natureza, usando água de forma consciente.',
        'colheita': '🧺 <strong>2. Colheita:</strong> No momento certo, os alimentos são colhidos frescos, mantendo o máximo de nutrientes e vitaminas essenciais.',
        'transporte': '🚚 <strong>3. Transporte:</strong> Os alimentos viajam de caminhão até as feiras e mercados. Quanto mais perto o produtor estiver de você, mais fresco o alimento chega!',
        'mesa': '🍽️ <strong>4. Na Mesa:</strong> Chega a sua vez! Consumir alimentos frescos e evitar desperdícios completa o ciclo saudável da terra até você.'
    };

    caixaTexto.innerHTML = textos[etapa] || 'Selecione uma etapa.';
}

// Função para processar o Quiz de Alimentação
function calcularResultado() {
    const opcoes = document.getElementsByName('alimento');
    let valorSelecionado = null;
    const divResultado = document.getElementById('resultado-quiz');

    for (const opcao of opcoes) {
        if (opcao.checked) {
            valorSelecionado = opcao.value;
            break;
        }
    }

    if (!valorSelecionado) {
        divResultado.innerHTML = "⚠️ Por favor, selecione uma opção antes de verificar.";
        divResultado.style.backgroundColor = "#ffffe0";
        divResultado.style.color = "#856404";
        return;
    }

    if (valorSelecionado === "3") {
        divResultado.innerHTML = "🎉 Excelente escolha! Alimentos naturais fortalecem sua saúde, geram menos lixo de embalagens e apoiam quem trabalha na agricultura.";
        divResultado.style.backgroundColor = "#d4edda";
        divResultado.style.color = "#155724";
    } else {
        divResultado.innerHTML = "⚠️ Atenção! Alimentos ultraprocessados contêm muito açúcar e sódio, além de gerarem muito lixo plástico. Que tal tentar descascar mais e desembalar menos?";
        divResultado.style.backgroundColor = "#f8d7da";
        divResultado.style.color = "#721c24";
    }
}