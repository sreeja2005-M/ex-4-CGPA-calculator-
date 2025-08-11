function addSubject() {
    const subjectRow = document.createElement('div');
    subjectRow.classList.add('subject-row');
    subjectRow.innerHTML = `
        <input type="text" placeholder="Enter Subject Name">
        <input type="number" placeholder="Credits" min="1" step="0.5">
        <input type="text" placeholder="Grade (O, A+, A, B+, B)">
    `;
    document.getElementById('subjectInputs').appendChild(subjectRow);
}

function calculateCGPA() {
    const gradePoints = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6 };
    const rows = document.querySelectorAll('.subject-row');
    let totalCredits = 0, weightedPoints = 0;

    let tableHTML = `<table border="1" width="100%" style="text-align:center">
        <tr><th>Subject</th><th>Credits</th><th>Grade</th></tr>`;

    rows.forEach(row => {
        const name = row.children[0].value;
        const credits = parseFloat(row.children[1].value);
        const grade = row.children[2].value.toUpperCase();

        if (name && credits && gradePoints[grade] !== undefined) {
            totalCredits += credits;
            weightedPoints += credits * gradePoints[grade];
            tableHTML += `<tr><td>${name}</td><td>${credits}</td><td>${grade}</td></tr>`;
        }
    });

    tableHTML += `</table>`;

    if (totalCredits > 0) {
        const cgpa = (weightedPoints / totalCredits).toFixed(2);
        document.getElementById('result').innerHTML = tableHTML + `<p><strong>Your CGPA:</strong> ${cgpa}</p>`;
    } else {
        document.getElementById('result').innerHTML = "<p>Please enter valid data for all subjects.</p>";
    }
}
