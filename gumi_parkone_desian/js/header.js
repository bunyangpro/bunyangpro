document.addEventListener("DOMContentLoaded", function () {
   // 헤더 스크롤 이벤트 
  const header = document.getElementById("siteHeader");
  const call = document.querySelector(".header-tel img");


  window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
      header.classList.add("scrolled");
      call.src = "./images/call-color.svg";
    } else {
      header.classList.remove("scrolled");
      call.src = "./images/call.svg"
    }
  });
});

