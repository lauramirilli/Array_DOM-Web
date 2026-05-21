const alunos = [
    {
        nome: 'Laura',
        idade: '18',
        curso: 'Engenharia de Software',
        nota: 10
    },
    {
        nome: 'Bruce',
        idade: '12',
        curso: 'Ciências da Computaria',
        nota: 6.5
    },
    {
        nome: 'Giovanna',
        idade: '20',
        curso: 'Web Development',
        nota: 9
    },
    {
        nome: 'Daniel',
        idade: '30',
        curso: 'Integração de sistemas',
        nota: 8.5
    },
]

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >= 7 ? 'Aprovado' : 'Revisar conteúdo';

    listaAlunos.innerHTML += `
        <div class='card'>
            <h1>${aluno.nome}</h1>
            <p>Idade: ${aluno.idade}</p>
            <p>Curso: ${aluno.curso}</p>
            <p>Nota: ${aluno.nota}</p>
            <p>Situação: ${situacao}</p>
        </div>
    `;
})