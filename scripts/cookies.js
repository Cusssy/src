// setCookie("tema", "oscuro", 30);
// console.log(getCookie("tema")); // "oscuro"
// deleteCookie("tema");

window.setCookie = function(name, value, days) {
  let expires = "";
  if (days) {
    const d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + d.toUTCString();
  }
  document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
};

window.getCookie = function(name) {
  const cookies = document.cookie.split(";");
  for (let c of cookies) {
    const [key, ...rest] = c.trim().split("=");
    if (key === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
};

window.deleteCookie = function(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
};
