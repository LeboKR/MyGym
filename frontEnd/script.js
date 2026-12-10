import { sendNewUserToServer } from "./utils"

const fullNameEl = document.getElementById('userName')
const userEmailEl = document.getElementById('email')
const userPasswordEl = document.getElementById('password')
const signUpBtnEl = document.getElementById('signUpBtn')
const fillInAlertEl = document.getElementById('fillInAlertMessage')
const presentYearEl = document.querySelector('#presentYear')
const logInBtnEl = document.getElementById('logInBtn')
const regEx = new RegExp('[@.]')

if(signUpBtnEl)
{
    signUpBtnEl.addEventListener
    ('click', async event =>
        {
            event.preventDefault() 
            const fullName = fullNameEl.value
            const userEmail = userEmailEl.value
            const userPassword = userPasswordEl.value


            if(/@{1}/.test(userEmail) && !regEx.test(userEmail) && !/\s/.test(userEmail))
            {
                fillInAlertEl.textContent = "Please insert a valid email address"
                fillInAlertEl.classList.remove('hidden')
                return;
            }

            if(fullName.trim() && userEmail.trim() && userPassword.trim())
            {

                const NewUser = {name: fullName, email: userEmail, password: userPassword}
                const response = await sendNewUserToServer(NewUser)
                response.status === 200 ? console.log('Successfully sent payload to server') : console.log('Failed to send payload')

            } 
            else
            {
                fillInAlertEl.classList.remove('hidden')
            }
        }
    )
}

if(logInBtnEl)
{
    logInBtnEl.addEventListener('click', async event => {
    event.preventDefault();
    const userEmail = userEmailEl.value
    const userPassword = userPasswordEl.value

    if(/@{1}/.test(userEmail) && !regEx.test(userEmail) && !/\s/.test(userEmail))
    {
        fillInAlertEl.textContent = "Please insert a valid email address"
        fillInAlertEl.classList.remove('hidden')
        return;
    }

    if(userEmail.trim() && userPassword.trim())
    {
        

    } else {
        fillInAlertEl.classList.remove('hidden')
    }

    })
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