export function sendResponse(res, code, content)
{
    res.setHeader('Content-Type', 'application/json')
    res.statusCode = code
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST')
    res.end(JSON.stringify(content))
}
