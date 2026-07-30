function calcularTudo() {
    // ÉTICO
    const vendasEtico = parseFloat(document.getElementById("valVendEtico").value);
    const metaEtico = parseFloat(document.getElementById("valMetaEtico").value);

    // GENÉRICO
    const vendasGen = parseFloat(document.getElementById("valVendGen").value);
    const metaGen = parseFloat(document.getElementById("valMetaGen").value);

    // CAMPANHA (quantidade vendida)
    const qtdCamp = parseInt(document.getElementById("qtdCamp").value);
    const metaCamp = parseInt(document.getElementById("metaCamp").value);

    // VALE-TRANSPORTE (checkbox)
    const temValeTransporte = document.getElementById("valeTransporte").checked;

    // Validação
    if (
        isNaN(vendasEtico) || isNaN(metaEtico) ||
        isNaN(vendasGen) || isNaN(metaGen) ||
        isNaN(qtdCamp) || isNaN(metaCamp)
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    // Valor de referência para os descontos (não entra na soma, só usado no cálculo do %)
    const baseDesconto = 1760.00;

    // ÉTICO
    let taxaEtico = vendasEtico >= metaEtico ? 0.01 : 0.005;
    let comissaoEtico = vendasEtico * taxaEtico;

    // GENÉRICO
    let taxaGen = vendasGen >= metaGen ? 0.06 : 0.05;
    let comissaoGen = vendasGen * taxaGen;

    // CAMPANHA
    let valorPorCamp;

    if (qtdCamp >= 360) {
        valorPorCamp = 6;
    } else if (qtdCamp >= metaCamp) {
        valorPorCamp = 5;
    } else {
        valorPorCamp = 4;
    }

let comissaoCamp = qtdCamp * valorPorCamp;

    // TOTAL DE COMISSÕES (antes dos descontos)
    let totalComissoes = comissaoEtico + comissaoGen + comissaoCamp;

    // INSS (7,5% sobre 1760, descontado da comissão total)
    let descontoInss = baseDesconto * 0.075;

    // VALE-TRANSPORTE (6% sobre 1760, se marcado)
    let descontoValeTransporte = temValeTransporte ? baseDesconto * 0.06 : 0;

    // TOTAL DE DESCONTOS
    let totalDescontos = descontoInss + descontoValeTransporte;

    // TOTAL FINAL (comissões - descontos)
    let totalFinal = totalComissoes - totalDescontos;

    // Formatação
    const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    document.getElementById("rEtico").textContent = `R$ ${fmt(comissaoEtico)}`;
    document.getElementById("rGen").textContent = `R$ ${fmt(comissaoGen)}`;
    document.getElementById("rCamp").textContent = `R$ ${fmt(comissaoCamp)}`;
    document.getElementById("rSoma").textContent = `R$ ${fmt(totalComissoes)}`;
    document.getElementById("rInss").textContent = `- R$ ${fmt(descontoInss)}`;
    document.getElementById("rTotal").textContent = `R$ ${fmt(totalFinal)}`;

    const linhaVT = document.getElementById("linhaVT");
    if (temValeTransporte) {
        document.getElementById("rVT").textContent = `- R$ ${fmt(descontoValeTransporte)}`;
        linhaVT.style.display = "flex";
    } else {
        linhaVT.style.display = "none";
    }

    document.getElementById("recibo").classList.add("visivel");
}