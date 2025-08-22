<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Para Lavinia</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <canvas id="hearts"></canvas>

  <div class="container">
    <h1 class="title">Para Lavinia ❤️</h1>
    <p id="contador" class="contador"></p>

    <div class="buttons">
      <button onclick="abrirCartinha()">Abrir Cartinha</button>
      <button onclick="mostrarMotivos()">10 Motivos</button>
      <button onclick="togglePetalas()">🌹 Pétalas</button>
    </div>

    <!-- Cartinha -->
    <div id="cartinha" class="modal">
      <div class="modal-content">
        <span class="fechar" onclick="fecharCartinha()">&times;</span>
        <h2>Minha querida Lavinia,</h2>
        <p>
          Desde o dia que você entrou na minha vida, tudo ficou mais bonito.  
          Cada momento ao seu lado é único, e eu sou muito grato por ter você.  
          Te amo hoje, amanhã e sempre. ❤️
        </p>
        <p class="assinatura">Com amor, Pedro</p>
      </div>
    </div>

    <!-- Motivos (inicialmente escondidos) -->
    <div id="motivos" class="motivos hidden">
      <h2>10 Motivos pelos quais te amo 💕</h2>
      <div class="motivos-grid">
        <div class="card">Seu sorriso ilumina meu dia.</div>
        <div class="card">Você sempre me apoia.</div>
        <div class="card">Seu abraço é meu lar.</div>
        <div class="card">Você me inspira a ser melhor.</div>
        <div class="card">Seus olhos são minha paz.</div>
        <div class="card">Com você, tudo faz sentido.</div>
        <div class="card">Você me entende sem palavras.</div>
        <div class="card">Adoro nossas conversas infinitas.</div>
        <div class="card">Você transforma dias simples em especiais.</div>
        <div class="card">Te amar é meu maior presente.</div>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>