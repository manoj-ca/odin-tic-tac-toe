
const gameboard = (function () {

  const rows = 3;
  const cols = 3;
  const board = [];
  const x = () => 'X';
  const o = () => 'O';
  const dash = () => '-';

  const play = (token, row, col) => {
    if (board[row][col] == dash()) {
      if (token == x()) {
        board[row][col] = x();
      } else {
        board[row][col] = o();
      }
      return true;
    }
    return false;
  }

  const getAvailable = () => {
    let num = 0;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (board[i][j] == dash()) num++;
      }
    }
    return num;
  }

  const isWinner = (token) => {
    if (board[0][0] == token) {
      if (board[0][1] == token && board[0][2] == token) {
        return { win: true, box1: 1, box2: 2, box3: 3 };
      } else if (board[1][0] == token && board[2][0] == token) {
        return { win: true, box1: 1, box2: 4, box3: 7 };
      } else if (board[1][1] == token && board[2][2] == token) {
        return { win: true, box1: 1, box2: 5, box3: 9 };
      }
    }
    if (board[0][1] == token) {
      if (board[1][1] == token && board[2][1] == token) {
        return { win: true, box1: 2, box2: 5, box3: 8 };
      }
    }
    if (board[0][2] == token) {
      if (board[1][2] == token && board[2][2] == token) {
        return { win: true, box1: 3, box2: 6, box3: 9 };
      } else if (board[1][1] == token && board[2][0] == token) {
        return { win: true, box1: 3, box2: 5, box3: 7 };
      }
    }
    if (board[1][0] == token) {
      if (board[1][1] == token && board[1][2] == token) {
        return { win: true, box1: 4, box2: 5, box3: 6 };
      }
    }
    if (board[2][0] == token) {
      if (board[2][1] == token && board[2][2] == token) {
        return { win: true, box1: 7, box2: 8, box3: 9 };
      }
    }
    return { win: false, box1: 0, box2: 0, box3: 0 };
  }

  const reset = () => {
    for (let i = 0; i < rows; i++) {
      board[i] = [];
      for (let j = 0; j < cols; j++) {
        board[i][j] = dash();
      }
    }
  }

  reset();
  return { play, getAvailable, isWinner, reset, x, o };

})();

const gameplay = (function (player1 = 'Player 1', player2 = 'Player 2') {

  const players = [
    {
      name: player1,
      token: gameboard.x(),
      wins: 0
    },
    {
      name: player2,
      token: gameboard.o(),
      wins: 0
    }
  ];

  const setPlayer = (idx, name, wins) => {
    players[idx].name = name;
    players[idx].wins = wins;
  }

  let active = players[0];

  const switchPlayer = () => {
    active = active === players[0] ? players[1] : players[0];
  };
  const getActive = () => active;

  const endTurn = () => {
    const result = gameboard.isWinner(getActive().token);
    if (result.win) {
      getActive().wins++;
    } else {
      switchPlayer();
    }
    return result;
  }

  const newGame = () => gameboard.reset();

  return { getActive, endTurn, newGame, switchPlayer, setPlayer };

})();

const gamedisplay = (function () {

  const addDialog = document.querySelector(".add");
  const addCloseButton = document.querySelector(".add > button");
  const form = document.querySelector("form");
  const game = document.querySelector(".game");
  const p1name = document.querySelector(".one > .name");
  const p1msg = document.querySelector(".one > .msg");
  const p1wins = document.querySelector(".one > .wins");
  const p2name = document.querySelector(".two > .name");
  const p2msg = document.querySelector(".two > .msg");
  const p2wins = document.querySelector(".two > .wins");
  const newPlayers = document.querySelector(".newplayers");
  const newGame = document.querySelector(".newgame");
  let winner = false;

  const startNewGame = () => {
    winner = false;
    gameplay.newGame();
    if (gameplay.getActive().token == gameboard.o()) {
      gameplay.switchPlayer();
    }
    turnMsg();
    for (let i = 1; i < 10; i++) {
      const id = '.box' + i;
      const box = document.querySelector(id);
      box.textContent = '';
      box.style.backgroundColor = 'white';
    }
  }

  const turnMsg = () => {
    if (gameplay.getActive().token == gameboard.x()) {
      p1msg.textContent = 'Your turn!';
      p2msg.textContent = '';
    } else {
      p1msg.textContent = '';
      p2msg.textContent = 'Your turn!';
    }
  }

  const tieMsg = () => {
      p1msg.textContent = "It's a tie!";
      p2msg.textContent = "It's a tie!";
  }

  const winMsg = (result) => {
    if (gameplay.getActive().token == gameboard.x()) {
      p1msg.textContent = 'You win!';
      p2msg.textContent = '';
      p1wins.textContent = `Wins: ${gameplay.getActive().wins}`;
    } else {
      p1msg.textContent = '';
      p2msg.textContent = 'You win!';
      p2wins.textContent = `Wins: ${gameplay.getActive().wins}`;
    }
    const box1Sel = '.box' + result.box1;
    const box1 = document.querySelector(box1Sel);
    box1.style.backgroundColor = 'lime';

    const box2Sel = '.box' + result.box2;
    const box2 = document.querySelector(box2Sel);
    box2.style.backgroundColor = 'lime';

    const box3Sel = '.box' + result.box3;
    const box3 = document.querySelector(box3Sel);
    box3.style.backgroundColor = 'lime';
  }

  newPlayers.addEventListener("click", () => {
    addDialog.showModal();
  });

  addCloseButton.addEventListener("click", () => {
    form.reset();
    addDialog.close();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name1 = formData.get('player1');
    gameplay.setPlayer(0, name1, 0);
    p1name.textContent = name1 + " (X)";
    p1wins.textContent = 'Wins: 0';
    const name2 = formData.get('player2');
    gameplay.setPlayer(1, name2, 0);
    p2name.textContent = name2 + " (O)";
    p2wins.textContent = 'Wins: 0';
    startNewGame();
    form.reset();
    addDialog.close();
  });

  game.addEventListener("click", (e) => {
    if (winner) return;
    const row = e.target.dataset.row;
    const col = e.target.dataset.col;
    const valid = gameboard.play(gameplay.getActive().token, row, col);
    if (valid) {
      const id = '.' + e.target.classList[0];
      const box = document.querySelector(id);
      box.textContent = gameplay.getActive().token;
    } else {
      return;
    }
    const result = gameplay.endTurn();
    winner = result.win;
    if (winner) {
      winMsg(result);
    } else if (gameboard.getAvailable() > 0) {
      turnMsg();
    } else {
      tieMsg();
    }
  });

  newGame.addEventListener("click", () => {
    startNewGame();
  });

  turnMsg();

})();
