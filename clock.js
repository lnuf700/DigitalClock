const http = require('http');

const PORT = process.env.PORT || 3000;

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>FAISAL Clock</title>
  <style>
    body {
      margin: 0;
      height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background-color: #0d1117;
      color: #00ffcc;
      font-family: 'Courier New', monospace;
    }
    .clock-card {
      text-align: center;
      padding: 40px 60px;
      border: 2px solid #00ffcc;
      border-radius: 16px;
      box-shadow: 0 0 25px rgba(0, 255, 204, 0.2);
      background-color: #161b22;
    }
    #brand {
      font-size: 2.2rem;
      font-weight: bold;
      letter-spacing: 8px;
      color: #ffffff;
      margin-bottom: 15px;
      text-transform: uppercase;
    }
    #clock {
      font-size: 5rem;
      font-weight: bold;
      letter-spacing: 4px;
    }
    #date {
      font-size: 1.3rem;
      color: #8b949e;
      margin-top: 15px;
    }
  </style>
</head>
<body>
  <div class="clock-card">
    <div id="brand">FAISAL</div>
    <div id="clock">00:00:00</div>
    <div id="date">Loading...</div>
  </div>

  <script>
    function updateClock() {
      const now = new Date();
      document.getElementById('clock').textContent = now.toLocaleTimeString();
      document.getElementById('date').textContent = now.toDateString();
    }
    updateClock();
    setInterval(updateClock, 1000);
  </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`FAISAL clock running on port ${PORT}`);
});
