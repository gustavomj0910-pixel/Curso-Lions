const readline = require('readline');
const {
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
} = require('./Decks');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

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
                    listarFlashcardsDoBaralho(id);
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

module.exports = {
    exibirMenu
};