import http from 'node:http'
import {sendResponse} from './utils.js'


const PORT = 8080;

const server = http.createServer((req,res) =>{

    if(req.url.startsWith(`/api`) && req.method === 'POST')
    {
        console.log(`POST method request sent from URL: ${req.url}`);
        sendResponse(res, 200, 'Account successfully created')
        /*Handle the incoming data from the request body*/

    }

})

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})