(() => {
    const path = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll(".tab");
  
    links.forEach(a => {
      const href = a.getAttribute("href");
      const isActive = href === path;
      a.classList.toggle("active", isActive);
      if (isActive) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  })();
  