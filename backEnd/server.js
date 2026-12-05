import http from 'node:http'

const PORT = 7080;

const server = http.createServer((req,res) =>{

    if(req.url.startsWith(`/api`) && req.method === 'POST')
    {
        console.log(`POST method request sent from URL: ${req.url}`);
        res.statusCode = 200;
        /*Handle the incoming data from the request body*/

    }

})

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})