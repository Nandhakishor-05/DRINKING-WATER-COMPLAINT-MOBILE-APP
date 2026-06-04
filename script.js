const form = document.getElementById("complaintForm");
const tableBody = document.getElementById("tableBody");

let total = 0;
let pending = 0;
let resolved = 0;
let urgent = 0;

// Form Submit
form.addEventListener("submit", function(e){

  e.preventDefault();

  const name = document.getElementById("name").value;
  const village = document.getElementById("village").value;
  const problem = document.getElementById("problem").value;
  const status = document.getElementById("status").value;

  const row = document.createElement("tr");

  let statusClass = "";

  if(status === "Pending"){
    statusClass = "low";
    pending++;
  }
  else if(status === "Resolved"){
    statusClass = "normal";
    resolved++;
  }
  else{
    statusClass = "critical";
    urgent++;
  }

  total++;

  row.innerHTML = `
    <td>${name}</td>
    <td>${village}</td>
    <td>${problem}</td>
    <td>
      <span class="status ${statusClass}">
        ${status}
      </span>
    </td>
  `;

  tableBody.appendChild(row);

  // Update Dashboard Counts
  updateCounts();

  // Reset Form
  form.reset();

});

// Function to Update Counts
function updateCounts(){

  document.getElementById("total").innerText = total;
  document.getElementById("pending").innerText = pending;
  document.getElementById("resolved").innerText = resolved;
  document.getElementById("urgent").innerText = urgent;

}

// Search Function
document.getElementById("search").addEventListener("keyup", function(){

  let filter = this.value.toLowerCase();
  let rows = tableBody.getElementsByTagName("tr");

  for(let i = 0; i < rows.length; i++){

    let text = rows[i].textContent.toLowerCase();

    rows[i].style.display =
      text.includes(filter) ? "" : "none";
  }

});

// Refresh Button Functionality
document.querySelector(".refresh").addEventListener("click", function(){

  // Clear Search Box
  document.getElementById("search").value = "";

  // Show All Rows Again
  let rows = tableBody.getElementsByTagName("tr");

  for(let i = 0; i < rows.length; i++){
    rows[i].style.display = "";
  }

  // Optional Alert
  alert("Complaint records refreshed successfully!");

});