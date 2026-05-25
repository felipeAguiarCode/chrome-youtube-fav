// Aplica tema antes do body renderizar (bloqueia o parser).
// Dark mode é o padrão; só fica light se o usuário tiver escolhido explicitamente.
try {
  if (localStorage.getItem("ytfavs:theme") !== "light") {
    document.documentElement.classList.add("dark");
  }
} catch (e) {
  document.documentElement.classList.add("dark");
}
