import {fastify} from 'fastify';
import { DatabaseMemory } from './database-memory.js';


const server = fastify();
server.get('/videos', () => {
    return 'Listando os Videos ...';
})
server.post('/videos', () =>{
    return 'Criando um Video ...';
})

server.delete('/videos/:id' , () =>{
    return 'Deletando um Video ...';
})
server.put('/videos/:id' , () =>{
    return 'Atualizando um Dado ...';
})

server.listen({
    port:8080
})