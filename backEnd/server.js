import http from 'node:http'

const PORT = 7080;

const server = http.createServer((req,res) =>{

    if(req.url.startsWith(`/api`))
    {
        console.log(`API base url hit from ${req.url}`)
    }

})

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})