
function addStudent() {

    let name = document.getElementById("name").value;

    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;

    row.insertCell(1).innerHTML = roll;

    row.insertCell(2).innerHTML =
        '<button onclick="deleteStudent(this)">Delete</button>';

    document.getElementById("name").value = "";

    document.getElementById("roll").value = "";
}


function deleteStudent(button) {

    let row = button.parentElement.parentElement;

    row.remove();

}


function searchStudent() {

    let search = document.getElementById("search").value.toLowerCase();

    let rows = document.getElementById("studentList").rows;

    for (let i = 0; i < rows.length; i++) {

        let name = rows[i].cells[0].innerHTML.toLowerCase();

        if (name.includes(search)) {
            rows[i].style.display = "";
        }
        else {
            rows[i].style.display = "none";
        }

    }

}
