const readline = require('readline');

let decks = [];
let flashcards = [];

let deckId = 1;
let flashcardId = 1;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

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

function buscarPorBaralho(idBaralho) {
    listarFlashcardsDoBaralho(idBaralho);
}

function exibirMenu() {
    const menuOptions = [
        { Opção: "1", Descrição: "Criar baralho" },
        { Opção: "2", Descrição: "Criar flashcard" },
        { Opção: "3", Descrição: "Listar baralhos" },
        { Opção: "4", Descrição: "Listar flashcards" },
        { Opção: "5", Descrição: "Listar flashcards de um baralho" },
        { Opção: "6", Descrição: "Atualizar baralho" },
        { Opção: "7", Descrição: "Atualizar flashcard" },
        { Opção: "8", Descrição: "Remover baralho" },
        { Opção: "9", Descrição: "Remover flashcard" },
        { Opção: "10", Descrição: "Buscar flashcards por pergunta" },
        { Opção: "11", Descrição: "Buscar flashcards por baralho" },
        { Opção: "x", Descrição: "Sair" }
    ];

    console.log ("---------------------------");
    console.log ("   SISTEMA DE FLASHCARDS   ");
    console.table (menuOptions);

    rl.question("Escolha uma opção: ", opcao => {
        switch (opcao) {
            case '1':
                rl.question ("Título do baralho: ", titulo => {
                    criarBaralho(titulo);
                    exibirMenu();
                });
                break;

            case '2':
                rl.question ("Pergunta: ", pergunta => {
                    rl.question ("Resposta: ", resposta => {
                        rl.question ("ID do baralho: ", idBaralho => {
                            criarFlashcard(pergunta, resposta, idBaralho);
                            exibirMenu();
                        });
                    });
                });
                break;

            case '3':
                listarBaralhos();
                exibirMenu();
                break;

            case '4':
                listarFlashcards();
                exibirMenu();
                break;

            case '5':
                rl.question ("ID do baralho: ", id => {
                    listarFlashcardsDoBaralho(id);
                    exibirMenu();
                });
                break;

            case '6':
                rl.question ("ID do baralho: ", id => {
                    rl.question ("Novo título: ", titulo => {
                        atualizarBaralho(id, titulo);
                        exibirMenu();
                    });
                });
                break;

            case '7':
                rl.question ("ID do flashcard: ", id => {
                    rl.question ("Nova pergunta: ", pergunta => {
                        rl.question ("Nova resposta: ", resposta => {
                            rl.question ("Novo ID do baralho: ", idBaralho => {
                                atualizarFlashcard(id, pergunta, resposta, idBaralho);
                                exibirMenu();
                            });
                        });
                    });
                });
                break;

            case '8':
                rl.question ("ID do baralho a remover: ", id => {
                    removerBaralho(id);
                    exibirMenu();
                });
                break;

            case '9':
                rl.question ("ID do flashcard a remover: ", id => {
                    removerFlashcard(id);
                    exibirMenu();
                });
                break;

            case '10':
                rl.question ("Digite a pergunta exata: ", pergunta => {
                    buscarPorPergunta(pergunta);
                    exibirMenu();
                });
                break;

            case '11':
                rl.question ("ID do baralho: ", id => {
                    buscarPorBaralho(id);
                    exibirMenu();
                });
                break;

            case 'x':
                console.log ("Encerrando...");
                rl.close();
                break;

            default:
                console.log ("❌ Opção inválida!");
                exibirMenu();
        }
    });
}

exibirMenu();