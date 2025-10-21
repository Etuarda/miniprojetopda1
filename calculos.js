export function calcularMedia(notas) {
    if (notas.length === 0) return 0;
    const soma = notas.reduce((acc, nota) => acc + nota, 0); // reduce
    return soma / notas.length;
}

export function calcularMediasIndividuais(estudantes) {
    return estudantes.map(estudante => ({
        nome: estudante.nome,
        idade: estudante.idade,
        notas: estudante.notas,
        media: calcularMedia(estudante.notas)
    }));
}

export function calcularMediaGeralTurma(estudantes) {
    const todasAsNotas = estudantes
        .reduce((acc, estudante) => acc.concat(estudante.notas), []);
    return calcularMedia(todasAsNotas);
}

export function encontrarMelhorEstudante(estudantes) {
    if (estudantes.length === 0) return null;

    const estudantesComMedia = calcularMediasIndividuais(estudantes);

    return estudantesComMedia.reduce((melhor, atual) => {
        return atual.media > melhor.media ? atual : melhor;
    }, estudantesComMedia[0]);
}

export function filtrarEstudantesPorStatus(estudantes, status) {
    const estudantesComMedia = calcularMediasIndividuais(estudantes);

    return estudantesComMedia.filter(estudante => {
        const media = estudante.media;
        switch (status) {
            case 'APROVADO':
                return media >= 7.0;
            case 'RECUPERACAO':
                return media >= 5.0 && media < 7.0;
            case 'REPROVADO':
                return media < 5.0;
            default:
                return false;
        }
    });
}

export function buscarEstudantePorNome(estudantes, termo) {
    const termoLower = termo.toLowerCase();
    return estudantes.filter(estudante =>
        estudante.nome.toLowerCase().includes(termoLower)
    );
}