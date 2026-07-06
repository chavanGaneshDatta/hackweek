const gradePoints = {
    "O":10,
    "A+":9,
    "A":8,
    "B+":7,
    "B":6,
    "C":5,
    "F":0
};

const tableBody = document.getElementById("tableBody");

function addSubject(){

    const row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" placeholder="Subject"></td>

        <td>
            <input type="number" class="credits" min="1">
        </td>

        <td>
            <select class="grade">
                <option>O</option>
                <option>A+</option>
                <option>A</option>
                <option>B+</option>
                <option>B</option>
                <option>C</option>
                <option>F</option>
            </select>
        </td>

        <td>
            <button onclick="this.parentElement.parentElement.remove()">
                Delete
            </button>
        </td>
    `;

    tableBody.appendChild(row);
}

document.getElementById("addSubjectBtn").onclick = addSubject;

document.getElementById("calculateGpaBtn").onclick = function(){

    let totalCredits = 0;
    let totalPoints = 0;

    document.querySelectorAll("#tableBody tr").forEach(row=>{

        const credits = Number(row.querySelector(".credits").value);
        const grade = row.querySelector(".grade").value;

        totalCredits += credits;
        totalPoints += credits * gradePoints[grade];
    });

    if(totalCredits===0){
        alert("Please enter subjects.");
        return;
    }

    const gpa = totalPoints / totalCredits;

    document.getElementById("gpaResult").innerText =
        "Semester GPA : " + gpa.toFixed(2);
};

document.getElementById("calculateCgpaBtn").onclick = function(){

    const prevCgpa = Number(document.getElementById("prevCgpa").value);
    const prevCredits = Number(document.getElementById("prevCredits").value);

    const currentGpa = Number(document.getElementById("currentGpa").value);
    const currentCredits = Number(document.getElementById("currentCredits").value);

    const cgpa =
        ((prevCgpa * prevCredits) +
        (currentGpa * currentCredits))
        /
        (prevCredits + currentCredits);

    document.getElementById("cgpaResult").innerText =
        "Current CGPA : " + cgpa.toFixed(2);
};

document.getElementById("generateBtn").onclick = function(){

    const count = Number(document.getElementById("remainingSemesters").value);

    const futureInputs = document.getElementById("futureInputs");

    futureInputs.innerHTML = "";

    for(let i=1;i<=count;i++){

        futureInputs.innerHTML += `
            <h4>Semester ${i}</h4>

            <input type="number"
            class="futureGpa"
            placeholder="Expected GPA">

            <input type="number"
            class="futureCredits"
            placeholder="Credits">
        `;
    }
};

document.getElementById("simulateBtn").onclick = function(){

    let cgpa = Number(document.getElementById("currentCgpa").value);
    let credits = Number(document.getElementById("completedCredits").value);

    const gpas = document.querySelectorAll(".futureGpa");
    const futureCredits = document.querySelectorAll(".futureCredits");

    for(let i=0;i<gpas.length;i++){

        const gpa = Number(gpas[i].value);
        const semCredits = Number(futureCredits[i].value);

        cgpa =
        ((cgpa * credits) + (gpa * semCredits))
        /
        (credits + semCredits);

        credits += semCredits;
    }

    document.getElementById("futureResult").innerText =
        "Expected Graduation CGPA : " + cgpa.toFixed(2);
};

// Add one row initially
addSubject();