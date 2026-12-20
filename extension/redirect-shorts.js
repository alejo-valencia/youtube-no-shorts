(() => {
  function redirectShorts() {
    const url = new URL(location.href);
    const video = url.pathname.match(/^\/shorts\/([\w-]{11})\/?$/);
    const channel = url.pathname.match(/^(\/(?:@[^/]+|(?:channel|c|user)\/[^/]+))\/shorts\/?$/);

    if (video) {
      url.pathname = "/watch";
      url.searchParams.set("v", video[1]);
    } else if (channel) {
      url.pathname = `${channel[1]}/videos`;
    } else if (/^\/(?:feed\/)?shorts\/?$/.test(url.pathname)) {
      url.pathname = "/";
      url.search = "";
      url.hash = "";
    } else {
      return;
    }

    location.replace(url.href);
  }

  redirectShorts();
  // YouTube also changes routes without reloading the document.
  window.navigation.addEventListener("currententrychange", redirectShorts);
  document.addEventListener("yt-navigate-finish", redirectShorts);
})();
