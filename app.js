/******************************************************************************************************
 * OBJETIVO: Criar uma API para realizar o CRUD de Clientes.
 * DATA: 15/07/2025
 * AUTOR: Rebeka Marcelino do Prado
 * Versão: 1.0
 * Observação:                                                                                        *
 *         Para criar a API precisamos instalar:                                                     *
 *                 express             npm install express --save                                     *
 *                 cors                npm install cors --save                                        *
 *                 body-parser         npm install body-parser --save                                 *
 *                                                                                                    *
 *          Para criar a integração com o Banco de Dados precisamos instalar:                         *
 *                 prisma               npm install prisma --save(para fazer a conexão com o BD)       *
 *                 prisma/client        npm install @prisma/client --save (para rodar os scripts SQL) *
 *                                                                                                    *  
 *                                                                                                    *
 *          Após a instalação do prima e do prisma client, devemos :                                  *
 *              npx prisma init                                     
 *                  
 *                                                                                                    *
 *          Você deverá configurar o arquivo .env e o schema.prisma com as credenciais do BD          *
 *          Após essa configuração voce deverá rodar o seguinte comando:                              *
 *                      npx prisma migrate dev   
 *
 *          Instalar o NodeMailer para mandar os emails
 * 
 *          npm install nodemailer
 * 
 *          npm install dotenv 
 *********************************************************************************************************/
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const bodyParserJSON = bodyParser.json();
const app = express();

app.use(cors());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

app.use(express.json());


/************************************
 *            Cliente ROTAS
 ************************************/


const controllerCliente = require('./controller/cliente/controllerCliente');

app.post('/v1/api/cliente', cors(), bodyParserJSON, async function (request, response) {
    //recebe o content-type da requisição
    let contentType=request.headers['content-type']
    //recebe do body da requisição os dados encaminhados

    
    let dadosBody=request.body
    let result= await controllerCliente.postCliente(dadosBody,contentType)
    response.status(result.status_code)
    response.json(result)
})

app.put('/v1/api/cliente/:id', cors(), bodyParserJSON, async function (request, response) {
    //recebe o content-type da requisição
    let contentType=request.headers['content-type']
    //recebe do body da requisição os dados encaminhados

    let id = request.params.id
    //body da requisição
    let dadosBody=request.body
    let result= await  controllerCliente.putCliente(id, dadosBody, contentType)
    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/api/clientes', cors(), async function (request, response) {
    let result = await controllerCliente.getClientes();
    response.status(result.status_code);
    response.json(result);
})


app.delete('/v1/api/cliente/:id', cors(), async function (request, response){
    let id = request.params.id
    let result = await controllerCliente.deleteCliente(id)

    response.status(result.status_code)
    response.json(result)
})

app.get('/v1/cliente/:id', async (req, res) => {
    const { id } = req.params;
  
    try {
      const cliente = await getClienteById(id);
      if (!cliente) {
        return res.status(404).json({ message: 'Cliente não encontrado' });
      }
  
      res.json(cliente);
    } catch (error) {
      res.status(500).json({ message: 'Erro no servidor' });
    }
  });



// Iniciando o servidor
app.listen(8080, () => {
    console.log('API 100Open funcionando e aguardando requisições...');
});
