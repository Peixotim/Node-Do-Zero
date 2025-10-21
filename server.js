import {createServer} from 'node:http';


const server = createServer((request,response) => {
    response.write("Hello World"); 
    response.end(); //Aqui termina o carregamento infinito
})



server.listen(8080); //Porta do server
