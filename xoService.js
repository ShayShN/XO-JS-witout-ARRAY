import {question as input} from "readline-sync";

export function createTableGame() {
    let table = []
    for (let digit = 1; digit <= 9; digit++) {
        table.push(digit);   
    }
    return table 
}

export function showTable(table) {
    for (let i = 0; i < table.length; i+=3){
        console.log(table.slice(i, (i+3)).join("  "));
    }  
}

export function insertTable(table, type) {
    while (true) {
            let choice = Number(input("enter a num place: "))
            if (table.includes(choice) ) {
                table[choice -1] = type 
                break      
            }
            else{continue}
    }
}

export function checkWin(table, typePlayer) {
        const indexes = [ [0,1,2],[3,4,5],[6,7,8],
                        [0,3,6],[1,4,7],[2,5,8],
                        [0,4,8],[2,4,6]]
        for (let [a,b,c] of indexes) {
            if (table[a] === typePlayer && table[b] === typePlayer && table[c] === typePlayer) {
                 return (`the winner is ${typePlayer}`)
            }

           
        }
        return null   
}
