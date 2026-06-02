const msg = document.getElementById("msg")
const email = document.getElementById("email")
const password = document.getElementById("password")

function errorText(data) {
    if (typeof data.detail === "string") {
        return data.detail
    }

    if (Array.isArray(data.detail)) {
        return data.detail.map(item => item.msg).join(", ")
    }

    return "Erro na requisição"
}

async function register() {
    msg.innerText = ""

    const response = await fetch("/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    })

    const data = await response.json()

    msg.innerText = response.ok ? "Cadastro feito, pode entrar" : errorText(data)
}

async function login() {
    msg.innerText = ""

    const response = await fetch("/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    })

    const data = await response.json()

    if (response.ok) {
        localStorage.setItem("token", data.access_token)
        location.href = "/"
        return
    }

    msg.innerText = errorText(data)
}