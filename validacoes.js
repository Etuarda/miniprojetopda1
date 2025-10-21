export function validarNome(nome) {
    if (!nome || nome.trim() === "") {
        console.log('ERRO: O nome não pode ser vazio.');
        return false;
    }
    return true;
}

export function validarIdade(idadeInput) {
    const idade = parseInt(idadeInput);
    if (isNaN(idade) || idade <= 0) {
        console.log('ERRO: A idade deve ser um número inteiro positivo.');
        return { valido: false, idade: 0 };
    }
    return { valido: true, idade: idade };
}

export function validarNotas(notasInput) {
    const notas = notasInput.split(',').map(n => parseFloat(n.trim()));

    if (notas.length === 0 || notas.some(isNaN)) {
        console.log('ERRO: As notas devem ser números e não podem ser vazias.');
        return { valido: false, notas: [] };
    }

    for (const nota of notas) {
        if (nota < 0 || nota > 10) {
            console.log(`ERRO: Nota inválida (${nota}). Todas as notas devem estar entre 0 e 10.`);
            return { valido: false, notas: [] };
        }
    }
    return { valido: true, notas: notas };
}