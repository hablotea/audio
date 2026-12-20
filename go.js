// Dirección de la tienda. Cambia solo esta línea si cambia el dominio.
window.HABLOTEA_STORE = "https://tx4q00-1s.myshopify.com";
document.querySelectorAll('[data-store]').forEach(a => a.href = window.HABLOTEA_STORE + a.dataset.store);
var r = document.body.dataset.redirect; if (r && window.HABLOTEA_STORE) location.replace(window.HABLOTEA_STORE + r);
