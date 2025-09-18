import * as repo from '../repository/appleRepository';

import { Router } from "express";
const endpoints = Router();

endpoints.get('/apple',  async  (req,resp)=> {
let registros = await repo.listarApple();
resp.send(registros);

})


endpoints.get('/apple/:id' , async (req,resp) => {

    let id = Number(req.params.id)
    let registros = await repo.consultarId(id)
    resp.send(registros);
})

endpoints.get('/apple/filtro' , async (req,resp) =>{

    let nome = req.query.nome
    let registros = await repo.filtrarNome(nome)
    resp.send(registros);
} )

endpoints.post('/apple', async (req,resp) => {
    let id = Number(req.params.id)
    let novosDados = req.body

     await repo.inserirApple(id, novosDados)

  resp.send({
    novoId: id
  })
})

endpoints.put('/apple/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarApple(id, novosDados);
  resp.send();
})


endpoints.delete('/apple/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.deletarId(id);
  resp.send();
})




export default endpoints;