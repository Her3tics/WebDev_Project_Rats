// Runs when the user tries to submit the form
function validateForm() {
  // Get the text typed into each form field
  var firstName = document.getElementById("first-name").value;
  var lastName = document.getElementById("last-name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  // Pattern used to check if the email format is valid
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Stop submission if any required field is left blank
  if (firstName === "" || lastName === "" || email === "" || message === "") {
    alert("Please fill out all fields.");
    return false;
  }

  // Stop submission if the email does not match the email pattern
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  // Allow the form to submit if everything is valid
  return true;
}
