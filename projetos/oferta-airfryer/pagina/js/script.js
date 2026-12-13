// Contador da lista de conferência. Nada é salvo nem enviado.
const itens = [...document.querySelectorAll('.lista input')];
const contador = document.getElementById('contador');
const progresso = document.getElementById('progresso');

function atualizar() {
  const feitos = itens.filter((item) => item.checked).length;
  contador.textContent = `${feitos} de ${itens.length} conferidos`;
  progresso.style.width = `${(feitos / itens.length) * 100}%`;
}

itens.forEach((item) => item.addEventListener('change', atualizar));
atualizar();
