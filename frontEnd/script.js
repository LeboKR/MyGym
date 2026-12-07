


const fullNameEl = document.getElementById('userName')
const userEmailEl = document.getElementById('email')
const userPasswordEl = document.getElementById('password')
const signUpBtnEl = document.getElementById('signUpBtn')
const fillInAlertEl = document.getElementById('fillInAlertMessage')
const presentYearEl = document.querySelector('#presentYear')



async function sendPayloadToServer(payload)
{
    try{
         const response = await fetch(
            `http://localhost:7080/api`,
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

if(signUpBtnEl){
signUpBtnEl.addEventListener('click', async event =>{
    event.preventDefault() 
    const fullName = fullNameEl.value
    const userEmail = userEmailEl.value
    const userPassword = userPasswordEl.value
    const regEx = new RegExp('[@.]')

    if(/@{1}/.test(userEmail) && !regEx.test(userEmail) && !/\s/.test(userEmail))
    {
        fillInAlertEl.textContent = "Please insert a valid email address"
        fillInAlertEl.classList.remove('hidden')
        return;
    }

    if(fullName.trim() && userEmail.trim() && userPassword.trim())
    {
        localStorage.clear()
        console.log('New Account successfully created.')

        const payload = {name: fullName, email: userEmail, password: userPassword}
        console.log(payload)
        const response = await sendPayloadToServer(payload)
        
        if (response.status === 200)
            console.log('Successfully sent the payload to the server')
        else
            console.log('Failed to send payload to server')

    } else {
        fillInAlertEl.classList.remove('hidden')
    }
}
)
}

function openSideBar(){
            const sideBar = document.querySelector('.sideBar');
            sideBar.classList.remove('hidden');
        }
function closeSideBar(){

            console.log('clicked')
            const sideBar = document.querySelector('.sideBar');
            sideBar.classList.add('hidden');
        }


presentYearEl.textContent = new Date().getFullYear()