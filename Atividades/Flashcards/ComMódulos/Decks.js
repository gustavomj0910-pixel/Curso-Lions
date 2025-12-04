let decks = [];
let flashcards = [];

let deckId = 1;
let flashcardId = 1;

function criarBaralho(titulo) {
    const novo = { id: deckId++, titulo };
    decks.push(novo);
    console.log("\nBaralho criado:", novo);
}

function criarFlashcard(pergunta, resposta, idBaralho) {
    idBaralho = Number(idBaralho);
    if (!decks.some(d => d.id === idBaralho)) {
        console.log("❌ Erro: Baralho não encontrado!");
        return;
    }

    const novo = {
        id: flashcardId++, 
        pergunta,
        resposta,
        idBaralho
    };

    flashcards.push(novo);
    console.log("\nFlashcard criado:", novo);
}

function listarBaralhos() {
    console.log("\n=== BARALHOS ===");
    console.table(decks);
}

function listarFlashcards() {
    console.log("\n=== FLASHCARDS ===");
    console.table(flashcards);
}

function listarFlashcardsDoBaralho(idBaralho) {
    idBaralho = Number(idBaralho);
    const lista = flashcards.filter(f => f.idBaralho === idBaralho);
    console.log("\nFlashcards do baralho", idBaralho);
    console.table(lista);
}

function atualizarBaralho(id, novoTitulo) {
    id = Number(id);
    const deck = decks.find(d => d.id === id);
    if (!deck) return console.log("❌ Baralho não encontrado!");
    deck.titulo = novoTitulo;
    console.log("✅ Baralho atualizado:", deck);
}

function atualizarFlashcard(id, pergunta, resposta, idBaralho) {
    id = Number(id);
    idBaralho = Number(idBaralho);

    const flash = flashcards.find(f => f.id === id);
    if (!flash) return console.log("❌ Flashcard não encontrado!");

    if (!decks.some(d => d.id === idBaralho)) {
        return console.log("❌ Baralho informado não existe!");
    }

    flash.pergunta = pergunta;
    flash.resposta = resposta;
    flash.idBaralho = idBaralho;

    console.log("✅ Flashcard atualizado:", flash);
}

function removerBaralho(id) {
    id = Number(id);
    const index = decks.findIndex(d => d.id === id);
    if (index === -1) return console.log("❌ Baralho não encontrado!");

    decks.splice(index, 1);
    flashcards = flashcards.filter(f => f.idBaralho !== id);

    console.log("✅ Seu baralho e seus flashcards foram removidos!");
}

function removerFlashcard(id) {
    id = Number(id);
    const index = flashcards.findIndex(f => f.id === id);
    if (index === -1) return console.log("❌ Flashcard não encontrado!");

    flashcards.splice(index, 1);
    console.log("✅ Flashcard removido!");
}

function buscarPorPergunta(pergunta) {
    const resultado = flashcards.filter(f => f.pergunta === pergunta);
    console.log("\nResultado da busca:");
    console.table(resultado);
}

module.exports = {
    criarBaralho,
    criarFlashcard,
    listarBaralhos,
    listarFlashcards,
    listarFlashcardsDoBaralho,
    atualizarBaralho,
    atualizarFlashcard,
    removerBaralho,
    removerFlashcard,
    buscarPorPergunta
};