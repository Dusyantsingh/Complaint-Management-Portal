let status1 = "In Progress";
let status2 = "Resolved";
let status3 = "Resolved";
let status4 = "Not Submitted";

function register() {
  let name = document.getElementById("n").value;
  let email = document.getElementById("e").value;
  let pass = document.getElementById("p").value;

  if (name == "" || email == "" || pass == "") {
    alert("Please fill all details");
  } else {
    alert("Welcome " + name + ", Registration Successful!");
  }
}

function submitComp() {
  let category = document.getElementById("t").value;
  let department = document.getElementById("d").value;
  let details = document.getElementById("desc").value;

  if (category == "" || department == "" || details == "") {
    alert("Please fill all complaint details");
  } else {
    status4 = "In Progress";

    document.getElementById("row4").style.display = "table-row";
    document.getElementById("newid").innerHTML = "004";
    document.getElementById("newcat").innerHTML = category;
    document.getElementById("newdept").innerHTML = department;
    document.getElementById("newstatus").innerHTML = status4;
    document.getElementById("newstatus").className = "badge-yellow";
    document.getElementById("newbtn").innerHTML = "<button type='button' class='small-btn' onclick='solve4()'>Resolve</button>";

    document.getElementById("showid").innerHTML = "Complaint Submitted! Your ID is 004";
  }
}

function solve1() {
  status1 = "Resolved";
  document.getElementById("s1").innerHTML = "Resolved";
  document.getElementById("s1").className = "badge-green";
  document.getElementById("b1").innerHTML = "Done";
}

function solve4() {
  status4 = "Resolved";
  document.getElementById("newstatus").innerHTML = "Resolved";
  document.getElementById("newstatus").className = "badge-green";
  document.getElementById("newbtn").innerHTML = "Done";
}

function find() {
  let id = document.getElementById("search").value;

  if (id == "001") {
    document.getElementById("statusout").innerHTML = "Complaint 001 Status: " + status1;
  } else if (id == "002") {
    document.getElementById("statusout").innerHTML = "Complaint 002 Status: " + status2;
  } else if (id == "003") {
    document.getElementById("statusout").innerHTML = "Complaint 003 Status: " + status3;
  } else if (id == "004") {
    document.getElementById("statusout").innerHTML = "Complaint 004 Status: " + status4;
  } else {
    document.getElementById("statusout").innerHTML = "Complaint ID not found";
  }
}