import { createTableGame, showTable, insertTable, checkWin } from "./xoService.js";

const player1 = 'X'
const player2 = 'O'

function main() {
    const table = createTableGame()
    while (table.some((place) => typeof(place) === 'number')) {
        console.log("player 1 turn 'X");

        showTable(table)
        insertTable(table, player1)
        const chekX = checkWin(table, player1)
        if (chekX){
            showTable(table);
            console.log(chekX);
            break
        }
        if (!table.some((place) => typeof(place) === 'number')){
            showTable(table);
            console.log("!TIE!");
            break}

        console.log("player 2 turn 'O");
        showTable(table)
        insertTable(table, player2)
        const chekO = checkWin(table, player2)
        if (chekO){
            showTable(table);
            console.log(chekO);
            break
        }

    }
}
main()