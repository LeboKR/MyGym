import http from 'node:http'
import {sendResponse} from './utils.js'


const PORT = 8080;

const server = http.createServer(async (req,res) =>{

    if(req.url.startsWith(`/api`) && req.method === 'POST')
    {
        console.log(`POST method request sent from URL: ${req.url}`);
        let requestBody = ''
        for await (const chunk of req)
        {
            requestBody += chunk
        }
        console.log(JSON.parse(requestBody))
        sendResponse(res, 200, 'Account successfully created')
        /*Handle the incoming data from the request body*/

    }
    else
    {
        res.statusCode = 404
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({error: `Error: ${res.statusCode}, what you are looking for is not found`}))
    }

})

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})