const prompt = require('prompt-sync')();

let hamburgueria = []

function exibirMenu(){
    console.log('\n ----Menu da hamburgueria----')
    console.log('1 - Adicionar') // CREATE
    console.log('2 - Listar') //READ
    console.log('3 - Alterar')//UPDATE
    console.log('4 - Deletar')//DELETE
    console.log('5 - Sair')
}
//exibirMenu()

//Adicionar
function adicionarHamburguer(){
    const nome = prompt('Nome do hambúrguer: ')
    const preco = parseFloat(prompt('Preço do hambúrguer: '))
    
    hamburgueria.push({nome,preco})
    console.log('hambúrguer adicionado com sucesso!')
}

function verHamburguer(){
if (hamburgueria.length === 0) {
    console.log('Nenhum hambúrguer encontrado, tente novamente.')
    return;
}

    console.log('\n Lista de hambúrgueres: ')

for (let i = 0; i < hamburgueria.length; i++) {
    let hamburguer = hamburgueria[i]
    console.log(`${i + 1} Nome: ${hamburguer.nome}, Preço R$: ${hamburguer.preco}`)
}
}

adicionarHamburguer()
adicionarHamburguer()
verHamburguer()
