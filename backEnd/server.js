import http from 'node:http'
import {sendResponse, setCorsHeaders, handleNewData} from './utils.js'


const PORT = 8080;

const server = http.createServer(async (req,res) =>{
    setCorsHeaders(res)

    if(req.url === '/' && req.method === 'GET')
    {
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/json')
        res.end(filePath)
    }

    if(req.url.startsWith(`/api`) && req.method === 'OPTIONS')
    {
        res.statusCode = 204
        res.end()
    }
    else if(req.url.startsWith(`/api`) && req.method === 'POST')
    {
    
    

        sendResponse(res, 200, 'Payload received successfully')

        let requestBody = ''

        for await (const chunk of req)
        {
            requestBody += chunk
        }

        const requestData = JSON.parse(requestBody)

        handleNewData(requestData)
        


    }
    else
    {
        sendResponse(res, 404, 'Not Found')
    }
})

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})