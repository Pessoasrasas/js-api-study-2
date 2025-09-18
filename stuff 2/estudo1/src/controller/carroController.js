import * as repo from '../Repository/carroRepository.js';

import {  Router } from "express";
const endpoints = Router();

endpoints.get('/carro',  async  (req,resp)=> {
let registros = await repo.listarCarro();
resp.send(registros);

})

endpoints.get('/carro/:id' , async (req,resp) => {

    let id = Number(req.params.id)
    let registros = await repo.consultarId(id)
    resp.send(registros);
})

endpoints.get('/carro/filtro' , async (req,resp) =>{

    let nome = req.query.nome
    let registros = await repo.filtrarNome(nome)
    resp.send(registros);
} )

endpoints.post('/carro', async (req, resp) => {
  let novosDados = req.body;

  let id = await repo.inserirCarro(novosDados);

  resp.send({
    novoId: id
  })
})




endpoints.put('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarCarro(id, novosDados);
  resp.send();
})


endpoints.delete('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.deletarId(id);
  resp.send();
})




export default endpoints;