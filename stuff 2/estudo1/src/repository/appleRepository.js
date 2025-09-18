import { conection } from "./conection.js"


export async function listarApple() {
    const comando = `
      select * from produtos_apple`
  
    let [registros] = await conection.query(comando);
    return registros;
  }
export async function consultarId(id){

    const comando =
    `select * from  produtos_apple
    where id_produto = ?`

    const[registros] = await conection.query (comando,[id])
    return registros[0];

}

export async function filtrarNome(nome){

    const comando =
    `select * from produtos_apple
    where nome like ?`

    const[registros] = await conection.query(comando, ['%' + nome + '%'])
    return registros;
}

export async function deletarId(id){

    const comando =
    `delete from produtos_apple
    where id_produto =? 
    `

    const[registros] = await conection.query(comando, [id])
}

export async function alterarApple(id, novosDados){

    const comando =
    `update produtos_apple
    set nome =? ,                               
    categoria=? ,                           
    modelo =?,                               
    capacidade_armazenamento =? ,             
    cor=? ,                                  
    preco D=? ,                              
    data_lancamento =?,                     
    status =?,                            
    descricao =?,                                   
    criado_em =?,                               
    atualizado_em =? 
    where id_produto =?,
    `

    const[registros] = await conection.query(comando, [novosDados.nome, novosDados.categoria, novosDados.modelo, novosDados.capacidade_armazenamento ,             
        novosDados.cor ,                                  
        novosDados.preco,                              
        novosDados.data_lancamento,                     
        novosDados.status,                            
        novosDados.descricao,                                   
        novosDados.criado_em,                               
        novosDados.atualizado_em,
    id ])

    
}

export async function inserirApple(id ,novosDados) {
    const comando = `
      INSERT INTO produtos_apple(nome,categoria, modelo,capacidade_armazenamento, cor, preco, data_lancamento, status, descricao, criado_em, atualizado_em)
                 values (?, ?, ?,?,?,?,?,?,?,?,?)
    `
  
    let[registros] = await conection.query(comando, [novosDados.nome, novosDados.categoria, novosDados.modelo, novosDados.capacidade_armazenamento ,             
        novosDados.cor ,                                  
        novosDados.preco,                              
        novosDados.data_lancamento,                     
        novosDados.status,                            
        novosDados.descricao,                                   
        novosDados.criado_em,                               
        novosDados.atualizado_em,
    id ])

    return registros.insertId;
  }
