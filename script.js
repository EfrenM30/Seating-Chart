let chart = [
    ["", "", "", ""],
    ["", "", "", ""],
    ["", "", "", ""],
    ["", "", "", ""]
];

let currentMode = "assign";
let firstRow = -1;
let firstCol = -1;

function drawChart() {

    let display = document.getElementById("grid");
    let html = "<table>";

    for (let i = 0; i < chart.length; i++) {
        html += "<tr>";
        for (let j = 0; j < chart.length; j++) {

            let text = chart[i][j] === "" ? "Empty" : chart[i][j];
            let className = chart[i][j] === "" ? "empty" : "filled";

            if (i === firstRow && j === firstCol) {
                className += " selected";
            }

            html += `<td class="${className}" onclick="cellClicked(this, ${i}, ${j})">
                        ${text}
                     </td>`;
        }
        html += "</tr>";
    }

    html += "</table>";
    display.innerHTML = html;

    updateStats();
}

function cellClicked(cell, row, col) {

    firstRow = row;
    firstCol = col;

    let input = document.getElementById("studentName");
    let name = input.value.trim();

    if (currentMode === "assign") {

        if (name === "") {
            document.getElementById("message").innerHTML = "Type a name first.";
            drawChart();
            return;
        }

        if (chart[row][col] !== "") {
            document.getElementById("message").innerHTML = "Seat already taken.";
            return;
        }

        chart[row][col] = name;
        input.value = "";
        document.getElementById("message").innerHTML = `Student assigned.`;
    } 
    else {

        if (chart[row][col] === "") {
            document.getElementById("message").innerHTML = "That seat is already empty.";
            return;
        }

        let removed = chart[row][col];
        chart[row][col] = "";
        document.getElementById("message").innerHTML =
            `Removed ${removed} from row ${row + 1}, seat ${col + 1}.`;
    }

    drawChart();
}

function assignMode() {
    currentMode = "assign";
    document.getElementById("modeText").innerHTML =
        "Mode: Assign (click empty seat)";
}

function removeMode() {
    currentMode = "remove";
    document.getElementById("modeText").innerHTML =
        "Mode: Remove (click filled seat)";
}

function resetChart() {

    for (let i = 0; i < chart.length; i++) {
        for (let j = 0; j < chart.length; j++) {
            chart[i][j] = "";
        }
    }

    firstRow = -1;
    firstCol = -1;

    document.getElementById("message").innerHTML = "Seating chart reset.";

    drawChart();
}

function updateStats() {

    let total = 0;
    let filled = 0;

    for (let i = 0; i < chart.length; i++) {
        for (let j = 0; j < chart.length; j++) {
            total++;
            if (chart[i][j] !== "") {
                filled++;
            }
        }
    }

    document.getElementById("stats").innerHTML =
        `Assigned Seats: ${filled} / ${total}`;
}

assignMode();
drawChart();