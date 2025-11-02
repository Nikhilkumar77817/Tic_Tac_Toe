const board = document.getElementById("board");
        const message = document.getElementById("message");
        let currentPlayer = "X";
        let cells = ["", "", "", "", "", "", "", "", ""];

        function createBoard() {
            board.innerHTML = "";
            cells.forEach((cell, index) => {
                const div = document.createElement("div");
                div.classList.add("cell");
                div.dataset.index = index;
                div.addEventListener("click", handleClick);
                div.textContent = cell;
                board.appendChild(div);
            });
        }

        function handleClick(event) {
            const index = event.target.dataset.index;
            if (cells[index] === "") {
                cells[index] = currentPlayer;
                event.target.textContent = currentPlayer;
                event.target.classList.add("taken");
                if (checkWinner()) {
                    message.textContent = `Player ${currentPlayer} Wins!`;
                    disableBoard();
                    return;
                }
                currentPlayer = currentPlayer === "X" ? "O" : "X";
            }
        }

        function checkWinner() {
            const winPatterns = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
                [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
                [0, 4, 8], [2, 4, 6] // Diagonals
            ];
            return winPatterns.some(pattern => {
                return pattern.every(index => cells[index] === currentPlayer);
            });
        }

        function disableBoard() {
            document.querySelectorAll(".cell").forEach(cell => cell.removeEventListener("click", handleClick));
        }

        function resetGame() {
            cells = ["", "", "", "", "", "", "", "", ""];
            currentPlayer = "X";
            message.textContent = "";
            createBoard();
        }

        createBoard();