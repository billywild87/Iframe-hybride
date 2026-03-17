$(function () {
  function navigate(url, pushState, src) {
    $("sidebar a").removeClass("active");
    $('sidebar a[data-url="' + url + '"]').addClass("active");
    if (pushState) history.pushState({ url: url, src: src }, "", src);
    $("main").load(url + " main");
  }

  var $active = $("sidebar a.active");
  var initUrl = $active.length ? $active.data("url") : "/";
  var initSrc = $active.length ? $active.data("src") : "/";
  history.replaceState(
    { url: initUrl, src: initSrc },
    "",
    window.location.pathname,
  );

  $("sidebar a[data-url]").on("click", function () {
    navigate($(this).data("url"), true, $(this).data("src"));
  });

  $(window).on("popstate", function (e) {
    var state = e.originalEvent.state;
    if (state) navigate(state.url, false, state.src);
  });

  window.openDrawer = function (src, content) {
    if (src) {
      $("#drawer-iframe").attr("src", src).show();
      $("#drawer-content").hide();
    } else if (content) {
      $("#drawer-content").html(content).show();
      $("#drawer-iframe").hide();
    }
    $("#drawer-overlay").addClass("open");
    $("body").css("overflow", "hidden");
  };

  window.closeDrawer = function () {
    $("#drawer-overlay").removeClass("open");
    $("body").css("overflow", "");
  };

  $("#drawer-overlay").on("click", function (e) {
    if (e.target === this) closeDrawer();
  });

  function openModal() {
    $("#overlay").addClass("open");
    $("body").css("overflow", "hidden");
  }

  function closeModal() {
    $("#overlay").removeClass("open");
    $("body").css("overflow", "");
  }

  $("#overlay").on("click", function (e) {
    if (e.target === this) closeModal();
  });

  $(window).on("message", function (e) {
    var data = e.originalEvent.data;
    if (e.originalEvent.origin !== window.REACT_ORIGIN) return;
    if (data.type === "SHOW_MODAL") {
      $("#modal-iframe").attr("src", window.REACT_BASE + data.path);
      openModal();
    } else if (data.type === "HIDE_MODAL") {
      closeModal();
    } else if (data.type === "SHOW_DRAWER") {
      window.openDrawer(data.src || null, data.content || null);
    } else if (data.type === "HIDE_DRAWER") {
      closeDrawer();
    } else if (data.type === "NAVIGATE") {
      var url = new URL(data.href);
      navigate("/pages" + url.pathname + url.search, true, url.pathname + url.search);
    }
  });
});
