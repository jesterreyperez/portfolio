// This function opens or closes the mobile menu and changes the icon style
// Creates a reusable function called toggleMenu; runs whenever it's called (on click)
function toggleMenu() {
  const menu = document.querySelector(".menu-links"); // Find the menu container with the class "menu-links"
  const icon = document.querySelector(".hamburger-icon"); // Finds the 3-line icon and stores it in "icon"
  menu.classList.toggle("open"); // Add or remove the "open" class on the menu to show or hide it (this expands/collapses the dropdown)
  icon.classList.toggle("open"); // Add or remove the "open" class on the icon to animate it (this turns the 3 lines into an X)
}
