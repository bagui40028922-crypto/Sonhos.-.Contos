async function carregarComponente(seletor, arquivo) {
    const elemento = document.querySelector(seletor);

    if (!elemento) {
        console.error(`Elemento não encontrado: ${seletor}`);
        return;
    }

    try {
        const resposta = await fetch(arquivo);

        if (!resposta.ok) {
            throw new Error(
                `Falha ao carregar ${arquivo}. Status: ${resposta.status}`
            );
        }

        const conteudo = await resposta.text();

        elemento.innerHTML = conteudo;

    } catch (erro) {
        console.error(
            `Erro ao carregar o componente ${seletor}:`,
            erro
        );
    }
}

document.addEventListener("DOMContentLoaded", () => {
    carregarComponente(
        "#cabecalho",
        "componentes/cabecalho.html"
    );

    carregarComponente(
        "#rodape",
        "componentes/rodape.html"
    );

    carregarComponente(
        "#menu",
        "componentes/menu-btn.html"
    );
});
