// Show program details
function showDetails(id) {
  document.querySelectorAll('.program-details').forEach(div => {
    div.style.display = 'none';
  });
  document.getElementById(id).style.display = 'block';
  document.getElementById('programList').style.display = 'none';
}

// Go back to program list
function goBack() {
  document.querySelectorAll('.program-details').forEach(div => {
    div.style.display = 'none';
  });
  document.getElementById('programList').style.display = 'block';
}
