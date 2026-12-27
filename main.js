// Mark the current page in the nav and add a little radio-tuning line on load.
(function () {
  var here = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav a");
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href");
    if (href === here) {
      links[i].setAttribute("aria-current", "page");
      links[i].classList.add("active");
    } else {
      links[i].classList.remove("active");
    }
  }

  var stamp = document.querySelector("[data-stamp]");
  if (stamp) {
    stamp.textContent = "tuned in " + new Date().toLocaleDateString();
  }
})();
