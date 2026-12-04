* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

:root {
  --bg-gradient: linear-gradient(135deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3);
  --accent-color: #ff6b6b;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-gradient);
  background-size: 300% 300%;
  animation: gradientFlow 10s ease infinite;
  padding: 20px;
  transition: background 0.6s ease;
}

@keyframes gradientFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.card {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 24px;
  padding: 40px;
  max-width: 480px;
  width: 100%;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.badge {
  display: inline-block;
  background: linear-gradient(90deg, #ff6b6b, #5f27cd);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 16px;
}

h1 {
  font-size: 2.2rem;
  margin-bottom: 12px;
  background: linear-gradient(90deg, #ee5253, #5f27cd, #0abde3);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  color: #341f97;
  line-height: 1.6;
  margin-bottom: 24px;
  font-size: 1.05rem;
}

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  border: none;
  padding: 12px 22px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.btn:active {
  transform: scale(0.96);
}

.primary {
  background: linear-gradient(135deg, #ff6b6b, #ee5253);
  color: white;
  box-shadow: 0 6px 16px rgba(238, 82, 83, 0.35);
}

.secondary {
  background: linear-gradient(135deg, #0abde3, #5f27cd);
  color: white;
  box-shadow: 0 6px 16px rgba(95, 39, 205, 0.3);
}

.status {
  margin-top: 20px;
  margin-bottom: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: #576574;
}

/* Floating color dots created by JS */
.dot {
  position: fixed;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  pointer-events: none;
  animation: popUp 1s ease-out forwards;
}

@keyframes popUp {
  0% { transform: scale(0.5) translateY(0); opacity: 1; }
  100% { transform: scale(1.8) translateY(-120px); opacity: 0; }
}
