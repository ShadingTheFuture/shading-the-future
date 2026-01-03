async function loadPage(page) {
  const container = document.getElementById("content");

  const html = await fetch(`pages/${page}.html`).then(res => res.text());
  container.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
  // Load default page
  loadPage("home");

  // Bind sidebar links
  document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const page = link.getAttribute("data-page");
      loadPage(page);
    });
  });
}); 
const res = await fetch("/register", { method: "POST" });

let data;
try {
    data = await res.json();
} catch {
    console.error("Server did not return JSON");
} 