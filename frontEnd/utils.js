export async function sendNewUserToServer(payload)
{
    try{
         const response = await fetch(
            `http://localhost:8080/api`,
             {method: "POST",
            headers:{
                        'Content-Type': 'application/json'
                    },
            body: JSON.stringify(payload)
            }
        )

    return response;
    }
    catch(err)
    {
        throw new Error("Error sending payload to server /Error?/: " + err)
    }
}

