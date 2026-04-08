 function submitForm(){
    let first = document.getElementById("firstnametext").value;
    let last = document.getElementById("lastnametext").value;
    let classNum = document.getElementById("classtext").value;
    let subject = document.getElementById("subjecttext").value;
    let marks = Number(document.getElementById("markstext").value);

    let result = "";

    if (marks >= 500 && marks <= 800) {
        result += "<strong style='color:green;'>✔ Congratulations! You have passed.</strong><br><br>";
    } 
    else if (marks <= 499) {
        result += "<strong style='color:red;'>✘ Sorry! You have failed.</strong><br><br>";
    } 
    else if(marks > 800) {
        result += "<strong style='color:orange;'>⚠ Total marks should not be above 800.</strong><br><br>";
    }

    result += "<b>First Name:</b> " + first + "<br>";
    result += "<b>Last Name:</b> " + last + "<br>";
    result += "<b>Class:</b> " + classNum + "<br>";
    result += "<b>Subject:</b> " + subject + "<br>";
    result += "<b>Total Marks:</b> " + marks + "<br>";

    let demo = document.getElementById("demo");
    demo.style.display = "block";
    demo.innerHTML = result;

    // Clear input fields
    document.getElementById("firstnametext").value ="";
    document.getElementById("lastnametext").value ="";
    document.getElementById("classtext").value ="";
    document.getElementById("subjecttext").value ="";
    document.getElementById("markstext").value ="";
}
