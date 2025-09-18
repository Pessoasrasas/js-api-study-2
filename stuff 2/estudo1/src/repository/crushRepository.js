import { conection } from ".conection.js"


export async function listarCrush() {
    const comando = 
      `select * from crush`

    let [registros] = await conection.query(comando);
    return registros;
  }


export async function consultarId(id){

    const comando =
   ` select * from  crush
    where id = ?`

    const[registros] = await conection.query (comando)
    return registros[0];

}

export async function filtrarNome(nome){

   ` const comando =
    select * from crush
    where nome like ?`

    const[registros] = await conection.query(comando, ['%' + nome + '%'])
    return registros;
}

export async function deletarId(id){

  `  const comando =
    delete from crush
    where id =?
    `

    const[registros] = await conection.query(comando, [id])
}

export async function alterarCrush(id, novosDados){

    const comando =
   ` update crush 
    set nome = ?,
        idade = ?,
        genero =?,
        cidade = ?,
        interesses = ?,
        data_conheceu = ?,
        tem_contato = ?,
        nota_paixao = ?,
        status_relacionamento = ?`
    

    const[registros] = await conection.query(comando, [ nome ,
        idade ,
        genero ,
        cidade,
        interesses ,
        data_conheceu ,
        tem_contato ,
        nota_paixao ,
        status_relacionamento,
    id ])


}

export async function inserirCrush(id, novosDados) {
    const comando = 
     ` INSERT INTO carros( nome,idade,genero,cidade,interesses,data_conheceu,tem_contato,nota_paixao,status_relacionamento)
                 values (?,?,?,?,?,?,?,?)
`
   const[registros] = await conection.query(comando, [ novosDados.nome,
    novosDados.idade ,
    novosDados.genero ,
    novosDados.cidade ,
    novosDados.interesses ,
    novosDados.data_conheceu ,
    novosDados.tem_contato ,
    novosDados.nota_paixao ,
    novosDados.status_relacionamento,
    id
])

return registros.insertId;
}