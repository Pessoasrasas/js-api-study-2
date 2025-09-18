import { conection } from "./conection.js"


export async function listarCarro() {
    const comando = `
      select * from carros`
  
    let [registros] = await conection.query(comando);
    return registros;
  }


export async function consultarId(id){

    const comando =
    `select * from  carros
    where id_carro = ?`

    const[registros] = await conection.query (comando)
    return registros[0];

}

export async function filtrarNome(nome){

    const comando =
    `select * from carros
    where nome like ?`

    const[registros] = await conection.query(comando, ['%' + nome + '%'])
    return registros;
}

export async function deletarId(id){

    const comando =
    `delete from carros
    where id_carro =?
    `

    const[registros] = await conection.query(comando, [id])
}

export async function alterarCarro(id, novosDados){

    const comando =
    `update carros
    set nome =? ,                               
    marca=? ,                           
    modelo =?, 
    ano_fabricacao =?,                              
    ano_modelo  =? ,             
    cor=? , 
    placa =?,
    chassi =?,
    tipo_combustivel =?,
    quilometragem =?,                                  
    preco D=? ,                                                         
    descricao =?,                                   
    criado_em =?,                               
    atualizado_em =? 
    where id_carro =?
    `

    const[registros] = await conection.query(comando, [novosDados.marca, novosDados.modelo, novosDados.ano_fabricao ,             
        novosDados.ano_modelo,                                  
        novosDados.cor,                              
        novosDados.placa,                     
        novosDados.chassi, 
        novosDados.tipo_combustivel,
        novosDados.quilometragem,
        novosDados.preco,                           
        novosDados.descricao,                                   
        novosDados.criado_em,                               
        novosDados.atualizado_em,
    id ])

    
}

export async function inserirCarro(id, novosDados) {
    const comando = `
      INSERT INTO carros(marca, modelo,ano_fabricacao,ano_modelo, cor, placa, chassi, tipo_combustivel, quilometragem, preco, descricao, criado_em, atualizado_em)
                 values (?,?,?,?,?,?,?,?,?,?,?,?,?)`

   const[registros] = await conection.query(comando, [novosDados.marca,
    novosDados.modelo,
    novosDados.ano_fabricacao,
    novosDados.ano_modelo,
    novosDados.cor,
    novosDados.placa,
    novosDados.chassi,
    novosDados.tipo_combustivel,
    novosDados.quilometragem,
    novosDados.preco,
    novosDados.descricao,
    novosDados.criado_em,
    novosDados.atualizado_em,
    id
])

return registros.insertId;
}