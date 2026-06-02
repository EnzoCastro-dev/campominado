const token = localStorage.getItem("token")
const rows = document.getElementById("rows")
const msg = document.getElementById("msg")

if (!token) {
    location.href = "/login"
}

async function loadRanking() {
    const response = await fetch("/scores/ranking", {
        headers: {
            "Authorization": "Bearer " + token
        }
    })

    if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token")
        location.href = "/login"
        return
    }

    const data = await response.json()

    if (!response.ok) {
        msg.innerText = "Erro ao carregar ranking"
        return
    }

    rows.innerHTML = ""

    data.forEach((item, index) => {
        const tr = document.createElement("tr")
        const date = new Date(item.created_at).toLocaleString("pt-BR")

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.email}</td>
            <td>${item.seconds}s</td>
            <td>${item.board_size}</td>
            <td>${date}</td>
        `

        rows.appendChild(tr)
    })
}

loadRanking()