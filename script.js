// keeps track of whose turn it is X or O in our case and you can start with X or O by change this value here
let turn = 'X'

const allBoxes = document.querySelectorAll('.child')

// we have 9 cells in our board (9 div elements in the parent) so we need to put X or O in them
const board = ['', '', '', '', '', '', '', '', '']

//an array of the 8 winning combinations (rows, columns, diagonals) basically we have all around the board to check witch is 8 patterns
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

//we need to find the winner of this game - the program dose this by checking all the rows to find 3 X or 3 O (all the rows all the columns both diagonals)
function checkWinner() {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern
    if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  //if we reach the end of the loop and didn’t return anything no one has won yet so that is why we return null here
  return null
}

//we will fill all the divs with null value and reset the turn to what it was in our case it was X so the player can start over
function resetGame() {
  board.fill('')
  allBoxes.forEach((box) => (box.innerHTML = ''))
  turn = 'X'
}

allBoxes.forEach((box) => {
  box.addEventListener('click', () => {
    //by this we will find out what each cell (div element) have
    const index = box.dataset.index
    //and this line prevents the user from clicking the same box twice.
    if (board[index] !== '') return

    if (turn === 'X') {
      const xShape = document.createElement('div')
      xShape.style.position = 'relative'
      xShape.style.width = '100%'
      xShape.style.height = '100%'

      const line1 = document.createElement('div')
      const line2 = document.createElement('div')

      ;[line1, line2].forEach((line) => {
        line.style.position = 'absolute'
        line.style.top = '50%'
        line.style.left = '50%'
        line.style.width = '80%'
        line.style.height = '4px'
        line.style.backgroundColor = 'blue'
        line.style.transformOrigin = 'center'
        xShape.appendChild(line)
      })

      line1.style.transform = 'translate(-50%, -50%) rotate(45deg)'
      line2.style.transform = 'translate(-50%, -50%) rotate(-45deg)'

      box.appendChild(xShape)
      board[index] = 'X'
      turn = 'O'
    } else if (turn === 'O') {
      const oShape = document.createElement('div')
      oShape.style.width = '70%'
      oShape.style.height = '70%'
      oShape.style.border = '4px solid red'
      oShape.style.borderRadius = '50%'
      oShape.style.margin = 'auto'
      oShape.style.position = 'absolute'
      oShape.style.top = '0'
      oShape.style.bottom = '0'
      oShape.style.left = '0'
      oShape.style.right = '0'

      box.style.position = 'relative'
      box.appendChild(oShape)
      board[index] = 'O'
      turn = 'X'
    }

    //if we have a winner we should let the winner know
    const winner = checkWinner()
    if (winner) {
      setTimeout(() => {
        alert(winner + ' wins!')
        resetGame()
      }, 100)
    }

    //if none of them wins the game will locked some how and we called it draw!! so they can start over
    if (!winner && board.every((cell) => cell !== '')) {
      setTimeout(() => {
        alert('Draw!')
        resetGame()
      }, 100)
    }
  })
})
