const token = localStorage.getItem("token")
const board = document.getElementById("board")
const statusBox = document.getElementById("status")
const sizeSelect = document.getElementById("size")

let rows = 9
let cols = 9
let mines = 10
let cells = []
let playing = false
let timer = null
let seconds = 0

if (!token) {
    location.href = "/login"
}

function logout() {
    localStorage.removeItem("token")
    location.href = "/login"
}

function config() {
    const size = sizeSelect.value

    if (size === "16x16") {
        return { rows: 16, cols: 16, mines: 40 }
    }

    if (size === "30x16") {
        return { rows: 16, cols: 30, mines: 99 }
    }

    return { rows: 9, cols: 9, mines: 10 }
}

function newGame() {
    const selected = config()

    rows = selected.rows
    cols = selected.cols
    mines = selected.mines
    cells = []
    playing = true
    seconds = 0

    clearInterval(timer)

    timer = setInterval(() => {
        seconds++
        statusBox.innerText = seconds + "s - jogando"
    }, 1000)

    statusBox.innerText = "0s - jogando"
    board.innerHTML = ""
    board.style.display = "grid"
    board.style.gridTemplateColumns = "repeat(" + cols + ", 28px)"
    board.style.gridTemplateRows = "repeat(" + rows + ", 28px)"
    board.style.width = cols * 28 + "px"

    createCells()
    placeMines()
    countMines()
    draw()
}

function createCells() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            cells.push({
                row: r,
                col: c,
                mine: false,
                open: false,
                flag: false,
                near: 0
            })
        }
    }
}

function placeMines() {
    let total = 0

    while (total < mines) {
        const index = Math.floor(Math.random() * cells.length)

        if (!cells[index].mine) {
            cells[index].mine = true
            total++
        }
    }
}

function countMines() {
    cells.forEach(cell => {
        cell.near = neighbors(cell).filter(item => item.mine).length
    })
}

function neighbors(cell) {
    return cells.filter(item => {
        const rowDiff = Math.abs(item.row - cell.row)
        const colDiff = Math.abs(item.col - cell.col)

        return rowDiff <= 1 && colDiff <= 1 && item !== cell
    })
}

function draw() {
    board.innerHTML = ""

    cells.forEach((cell, index) => {
        const div = document.createElement("div")
        div.className = "cell"

        if (cell.open) {
            div.classList.add("open")
        }

        if (cell.flag) {
            div.classList.add("flag")
        }

        if (cell.open && cell.mine) {
            div.classList.add("mine")
            div.innerText = "*"
        }

        if (cell.open && !cell.mine && cell.near > 0) {
            div.innerText = cell.near
        }

        if (cell.flag && !cell.open) {
            div.innerText = "!"
        }

        div.onclick = () => openCell(index)

        div.oncontextmenu = event => {
            event.preventDefault()
            flagCell(index)
        }

        board.appendChild(div)
    })
}

function openCell(index) {
    if (!playing) {
        return
    }

    const cell = cells[index]

    if (cell.open || cell.flag) {
        return
    }

    cell.open = true

    if (cell.mine) {
        loseGame()
        return
    }

    if (cell.near === 0) {
        openEmpty(cell)
    }

    draw()
    checkWin()
}

function openEmpty(cell) {
    neighbors(cell).forEach(item => {
        if (!item.open && !item.mine && !item.flag) {
            item.open = true

            if (item.near === 0) {
                openEmpty(item)
            }
        }
    })
}

function flagCell(index) {
    if (!playing) {
        return
    }

    const cell = cells[index]

    if (cell.open) {
        return
    }

    cell.flag = !cell.flag
    draw()
}

function loseGame() {
    playing = false
    clearInterval(timer)

    cells.forEach(cell => {
        if (cell.mine) {
            cell.open = true
        }
    })

    statusBox.innerText = seconds + "s - derrota"
    draw()
}

function checkWin() {
    const opened = cells.filter(cell => cell.open && !cell.mine).length
    const safeCells = rows * cols - mines

    if (opened === safeCells) {
        winGame()
    }
}

async function winGame() {
    playing = false
    clearInterval(timer)
    statusBox.innerText = seconds + "s - vitória"

    const response = await fetch("/scores", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            seconds: seconds || 1,
            board_size: sizeSelect.value
        })
    })

    if (!response.ok) {
        statusBox.innerText = seconds + "s - vitória, mas não salvou no ranking"
    }
}

sizeSelect.onchange = () => {
    newGame()
}

newGame()