# 🎯 Calidad en 3 Segundos — ISTRA
## Quiz multijugador en tiempo real · ISO 9001:2015 Requisito 7.3

---

## ¿Cómo funciona?

- El **anfitrión** crea una sala y obtiene un **PIN de 4 dígitos**
- Los **participantes** entran desde su celular o laptop con ese PIN
- Todos responden al mismo tiempo — más rápido = más puntos (máx. 1000 pts)
- El anfitrión controla el ritmo y ve los resultados en tiempo real

---

## 🚀 Despliegue en Railway (GRATIS, 5 minutos)

### Paso 1 — Sube el código a GitHub

1. Ve a [github.com](https://github.com) → New repository → nombre: `kahoot-istra`
2. Sube todos estos archivos (o usa GitHub Desktop / git CLI):
   ```
   kahoot-istra/
   ├── server.js
   ├── package.json
   ├── README.md
   └── public/
       └── index.html
   ```

### Paso 2 — Despliega en Railway

1. Ve a [railway.app](https://railway.app) → **Start a New Project**
2. Elige **Deploy from GitHub repo**
3. Conecta tu cuenta GitHub y selecciona el repo `kahoot-istra`
4. Railway detecta automáticamente Node.js y despliega
5. En la pestaña **Settings → Networking** → **Generate Domain**
6. Copia tu URL pública (algo como `kahoot-istra-production.up.railway.app`)

### Paso 3 — ¡Listo!

Comparte la URL con tus participantes. El anfitrión crea la sala y los jugadores entran con el PIN.

---

## 🌐 Alternativa: Render.com (también gratis)

1. Ve a [render.com](https://render.com) → New → **Web Service**
2. Conecta tu repo de GitHub
3. Configura:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
4. Copia la URL generada

---

## 💻 Correr localmente (para probar)

```bash
# Instala dependencias
npm install

# Inicia el servidor
npm start

# Abre en el navegador
# http://localhost:3000
```

Para probar con múltiples jugadores, abre varias pestañas en `http://localhost:3000`.

---

## 📝 Agregar o editar preguntas

Edita el array `QUESTIONS` en `server.js`. Cada pregunta tiene:

```javascript
{
  q: "Texto de la pregunta",
  o: ["Opción A", "Opción B", "Opción C", "Opción D"],
  a: 1,          // índice de la respuesta correcta (0-3)
  e: "Explicación que aparece al revelar la respuesta"
}
```

El juego tiene actualmente **15 preguntas** sobre:
- Requisito 7.3 ISO 9001:2015
- Política de Calidad
- Objetivos de Calidad
- Metodología SMART

---

## ⚙️ Variables de entorno

| Variable | Valor por defecto | Descripción |
|----------|------------------|-------------|
| `PORT`   | `3000`           | Puerto del servidor |

Railway y Render asignan `PORT` automáticamente.

---

## 🎮 Reglas del juego

- **Puntuación**: 400–1000 pts por respuesta correcta (depende de la velocidad)
- **Tiempo por pregunta**: 10, 15 o 20 segundos (el anfitrión elige)
- **Jugadores**: 2–30 personas simultáneas
- **Preguntas**: 5, 10 o 15 por partida (el anfitrión elige)

---

## 🏗️ Arquitectura

```
Browser (Anfitrión)  ←──WebSocket──→  Node.js Server
Browser (Jugador 1)  ←──WebSocket──→  (Express + ws)
Browser (Jugador 2)  ←──WebSocket──→
...
```

- **Backend**: Node.js + Express + ws (WebSockets nativos)
- **Frontend**: HTML/CSS/JS puro, sin frameworks
- **Estado**: En memoria del servidor (se resetea si el servidor reinicia)
- **Fuente**: Barlow Condensed (Google Fonts)

---

Hecho con ❤️ para ISTRA · Tecnología en Seguros
