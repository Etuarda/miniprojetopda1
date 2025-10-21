import fs from 'fs';

const DATA_FILE = 'estudantes.json';
let estudantes = [];

export function carregarDados() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            estudantes = JSON.parse(data);
            console.log(`\nDados de ${estudantes.length} estudantes carregados.`);
        } else {
            console.log('\nArquivo de dados não encontrado. Iniciando com lista vazia.');
        }
    } catch (error) {
        console.error('ERRO ao carregar dados:', error.message);
        estudantes = [];
    }
}

export function salvarDados() {
    try {
        const data = JSON.stringify(estudantes, null, 2);
        fs.writeFileSync(DATA_FILE, data, 'utf8');
        console.log(`\nDados salvos com sucesso no ${DATA_FILE}.`);
    } catch (error) {
        console.error('ERRO ao salvar dados:', error.message);
    }
}

export function getEstudantes() {
    return estudantes;
}

export function adicionarEstudante(novoEstudante) {
    estudantes.push(novoEstudante);
}