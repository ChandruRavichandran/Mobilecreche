$(document).ready(function () {

  /* ================= SIDEBAR ACTIVE ================= */
  $(".sidebar div").click(function () {
    $(".sidebar div").removeClass("active");
    $(this).addClass("active");
  });

  /* ================= PROFILE DROPDOWN ================= */
  $(".profile-toggle").click(function (e) {
    e.stopPropagation();
    $(".profile-dropdown").slideToggle(200);
  });

  $(document).click(function () {
    $(".profile-dropdown").slideUp(200);
  });

  /* ================= SEARCH ================= */
  $(".search-box input").on("keyup", function () {
    let value = $(this).val().toLowerCase();
    $(".feature-card").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });

  /* ================= TABS (NEWS / HUB) ================= */
  $(".tab").click(function () {
    $(".tab").removeClass("active");
    $(this).addClass("active");
  });

  /* ================= SCROLL TO TOP ================= */
  $(".scroll-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  /* ================= MOBILE SIDEBAR TOGGLE (OPTIONAL) ================= */
  $(".menu-toggle").click(function () {
    $(".container1").toggleClass("open");
  });

});