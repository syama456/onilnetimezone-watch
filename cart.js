
    let navLinks = document.getElementById("navLinks");
    function showMenu() {
      navLinks.style.right = "0";
    }
    function hideMenu() {
      navLinks.style.right = "-100%";
    }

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

    let plusBtns = document.querySelectorAll(".plus");
    let minusBtns = document.querySelectorAll(".minus");

    plusBtns.forEach(btn => {
      btn.addEventListener("click", function () {

        let qty = this.parentElement.querySelector(".qty");
        let value = parseInt(qty.innerText);

        value++;
        qty.innerText = value;
      });
    });

    minusBtns.forEach(btn => {
      btn.addEventListener("click", function () {

        let qty = this.parentElement.querySelector(".qty");
        let value = parseInt(qty.innerText);

        if (value > 1) {
          value--;
          qty.innerText = value;
        }
      });
    });