
    let list = document.getElementById("navLinks");
    list.onclick = function (event) {
      if (event.target.tagName === "A") {

        let items = list.querySelectorAll("a");

        items.forEach(a => a.style.color = "");

        event.target.style.color = "#ea0e0e";
      }
    };




    let navLinks = document.getElementById("navLinks");
    function showMenu() {
      navLinks.style.right = "0";
    }
    function hideMenu() {
      navLinks.style.right = "-100%";
    }

    navLinks = document.getElementById("navLinks");

    let links = navLinks.querySelectorAll("a");

    links.forEach(link => {
      link.addEventListener("click", function () {
        navLinks.style.right = "-100%";
      });
    });

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {
      card.addEventListener("mouseover", () => {
        card.style.transform = "scale(1.05)";
      });

      card.addEventListener("mouseout", () => {
        card.style.transform = "scale(1)";
      });
    });


    let dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(drop => {
      let header = drop.querySelector(".dropdown-header");
      let btn = drop.querySelector(".toggle-btn");

      header.onclick = function () {


        dropdowns.forEach(d => {
          if (d !== drop) {
            d.classList.remove("active");
            let b = d.querySelector(".toggle-btn");
            if (b) b.textContent = "+";
          }
        });

        drop.classList.toggle("active");

        btn.textContent = drop.classList.contains("active") ? "-" : "+";
      };
    });

    let error = document.querySelectorAll(".error-msg");
    let btn = document.querySelectorAll(".shopbtn");

    btn.forEach((button, index) => {

      button.addEventListener("click", function () {

        error[index].innerHTML = "Something went wrong";

        setTimeout(() => {
          error[index].innerHTML = "";
        }, 1000);

      });

    });