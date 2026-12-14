import fs from 'node:fs/promises'
import path from 'node:path'

export function setCorsHeaders(res)
{
    res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5500')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS, GET')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

export function sendResponse(res, code, content)
{
    setCorsHeaders(res)
    res.setHeader('Content-Type', 'application/json')
    res.statusCode = code
    const payload = {message: content}
    res.end(JSON.stringify(payload))
}

export async function handleNewData(newData){
    const dataToBeWritten = JSON.stringify(newData)
    const filePath = path.join(import.meta.dirname, 'userData.json')
    console.log(`${dataToBeWritten} will be appended to file path: ${filePath}`)
    const data = await fs.readFile(filePath, 'utf8')
    const existingData = JSON.parse(data)
    existingData.push(newData)
    await fs.writeFile(filePath, JSON.stringify(existingData), 'utf8')
}