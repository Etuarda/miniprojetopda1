// app.js

import readline from 'readline';
import { carregarDados, salvarDados, getEstudantes, adicionarEstudante } from './dados.js';
import { validarNome, validarIdade, validarNotas } from './validacoes.js';
import {
    calcularMedia,
    calcularMediasIndividuais,
    calcularMediaGeralTurma,
    encontrarMelhorEstudante,
    filtrarEstudantesPorStatus,
    buscarEstudantePorNome
} from './calculos.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function exibirMenu() {
    console.log('\n========== GERENCIADOR DE ESTUDANTES ==========');
    console.log('1. Cadastrar Novo Estudante');
    console.log('2. Listar Todos os Estudantes');
    console.log('3. Buscar Estudante por Nome');
    console.log('4. Relatórios e Cálculos Estatísticos');
    console.log('0. Sair e Salvar Dados');
    console.log('===============================================');
}

function perguntarOpcao() {
    exibirMenu();
    rl.question('Escolha uma opção: ', (opcao) => {
        switch (opcao.trim()) {
            case '1':
                cadastrarEstudanteInterface();
                break;
            case '2':
                listarEstudantes();
                perguntarOpcao();
                break;
            case '3':
                buscarEstudanteInterface();
                break;
            case '4':
                menuRelatorios();
                break;
            case '0':
                salvarDados();
                rl.close();
                break;
            default:
                console.log('Opção inválida. Tente novamente.');
                perguntarOpcao();
        }
    });
}

function cadastrarEstudanteInterface() {
    rl.question('Nome do estudante: ', (nome) => {
        if (!validarNome(nome)) return perguntarOpcao();

        rl.question('Idade: ', (idadeInput) => {
            const { valido: idadeValida, idade } = validarIdade(idadeInput);
            if (!idadeValida) return perguntarOpcao();

            rl.question('Notas (separadas por vírgula, ex: 7.5, 8.0, 9.2): ', (notasInput) => {
                const { valido: notasValidas, notas } = validarNotas(notasInput);
                if (!notasValidas) return perguntarOpcao();

                const novoEstudante = { nome: nome.trim(), idade, notas };
                adicionarEstudante(novoEstudante);

                console.log(`\nEstudante "${nome.trim()}" cadastrado com sucesso!`);
                perguntarOpcao();
            });
        });
    });
}

function listarEstudantes() {
    const estudantes = getEstudantes();
    if (estudantes.length === 0) {
        console.log('\nNenhum estudante cadastrado.');
        return;
    }

    const listaComMedias = calcularMediasIndividuais(estudantes);

    console.log('\n--- LISTA DE ESTUDANTES ---');
    listaComMedias.forEach(item => {
        const { nome, idade, notas, media } = item;
        console.log(`Nome: ${nome} | Idade: ${idade} | Notas: [${notas.join(', ')}] | Média: ${media.toFixed(2)}`);
    });
    console.log('---------------------------');
}

function buscarEstudanteInterface() {
    rl.question('Digite o nome ou parte do nome para buscar: ', (termo) => {
        const estudantes = getEstudantes();
        const resultados = buscarEstudantePorNome(estudantes, termo);

        if (resultados.length === 0) {
            console.log(`\nNenhum estudante encontrado com o termo "${termo}".`);
        } else {
            console.log(`\n--- ${resultados.length} RESULTADO(S) ENCONTRADO(S) ---`);
            resultados.forEach(estudante => {
                const media = calcularMedia(estudante.notas).toFixed(2);
                console.log(`Nome: ${estudante.nome} | Idade: ${estudante.idade} | Média: ${media}`);
            });
            console.log('----------------------------------------------------');
        }
        perguntarOpcao();
    });
}

function menuRelatorios() {
    console.log('\n--- RELATÓRIOS E CÁLCULOS ---');
    console.log('1. Médias Individuais');
    console.log('2. Média Geral da Turma');
    console.log('3. Melhor Estudante');
    console.log('4. Relatório de Aprovados (>= 7.0)');
    console.log('5. Relatório de Recuperação (5.0 a 6.9)');
    console.log('6. Relatório de Reprovados (< 5.0)');
    console.log('0. Voltar ao Menu Principal');
    console.log('---------------------------------');

    rl.question('Escolha uma opção de relatório: ', (opcao) => {
        const estudantes = getEstudantes();
        if (estudantes.length === 0 && opcao !== '0') {
            console.log('\nNenhum estudante para realizar cálculos.');
            menuRelatorios();
            return;
        }

        switch (opcao.trim()) {
            case '1':
                const medias = calcularMediasIndividuais(estudantes);
                console.log('\n--- MÉDIAS INDIVIDUAIS ---');
                medias.forEach(item => console.log(`${item.nome}: ${item.media.toFixed(2)}`));
                break;
            case '2':
                const mediaGeral = calcularMediaGeralTurma(estudantes).toFixed(2);
                console.log(`\n--- MÉDIA GERAL DA TURMA ---`);
                console.log(`Média Geral: ${mediaGeral}`);
                break;
            case '3':
                const melhor = encontrarMelhorEstudante(estudantes);
                console.log(`\n--- MELHOR ESTUDANTE ---`);
                console.log(`Nome: ${melhor.nome} | Média: ${melhor.media.toFixed(2)}`);
                break;
            case '4':
                const aprovados = filtrarEstudantesPorStatus(estudantes, 'APROVADO');
                exibirRelatorio('APROVADOS', aprovados);
                break;
            case '5':
                const recuperacao = filtrarEstudantesPorStatus(estudantes, 'RECUPERACAO');
                exibirRelatorio('EM RECUPERAÇÃO', recuperacao);
                break;
            case '6':
                const reprovados = filtrarEstudantesPorStatus(estudantes, 'REPROVADO');
                exibirRelatorio('REPROVADOS', reprovados);
                break;
            case '0':
                perguntarOpcao();
                return;
            default:
                console.log('Opção inválida.');
        }
        menuRelatorios();
    });
}

function exibirRelatorio(titulo, lista) {
    console.log(`\n--- RELATÓRIO DE ${titulo} (${lista.length} estudantes) ---`);
    if (lista.length === 0) {
        console.log(`Nenhum estudante encontrado.`);
    } else {
        lista.forEach(e => console.log(`Nome: ${e.nome} | Média: ${e.media.toFixed(2)}`));
    }
    console.log('------------------------------------');
}

function iniciarSistema() {
    carregarDados();
    perguntarOpcao();
}

iniciarSistema();