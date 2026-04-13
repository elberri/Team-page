# The Creative Crew – Team Page

Proyecto desarrollado con **React + Vite + TailwindCSS** basado en el challenge de devChallenges.io.

---

## 🚀 Cómo correr el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## 📁 Estructura del proyecto

```
team-page/
├── public/
│   └── images/          ← 📸 PON TUS FOTOS AQUÍ
│       ├── bill-mahoney.jpg
│       ├── saba-cabrera.jpg
│       ├── shae-le.jpg
│       ├── skylah-lu.jpg
│       ├── griff-richards.jpg
│       └── stan-john.jpg
│
├── src/
│   ├── components/
│   │   ├── PageHeader.jsx   ← Título + descripción del equipo
│   │   ├── TeamCard.jsx     ← Card individual de cada miembro
│   │   ├── TeamGrid.jsx     ← Grilla con el layout escalonado
│   │   └── PageFooter.jsx   ← Pie de página
│   │
│   ├── data/
│   │   └── teamMembers.js   ← ✏️ EDITA AQUÍ para agregar/quitar miembros
│   │
│   ├── App.jsx              ← Componente raíz
│   ├── main.jsx             ← Entry point
│   └── index.css            ← Estilos globales + Tailwind
│
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 📸 Agregar tus fotos

1. Copia tus imágenes a la carpeta **`public/images/`**
2. Asegúrate de que los nombres coincidan con los del array en `src/data/teamMembers.js`

Por ejemplo, si tu foto se llama `foto-bill.jpg`, abre `teamMembers.js` y cambia:
```js
image: '/images/bill-mahoney.jpg',
// →
image: '/images/foto-bill.jpg',
```

---

## ✏️ Agregar o editar miembros

Abre `src/data/teamMembers.js` y modifica el array:

```js
{
  id: 7,
  name: 'Nuevo Miembro',
  role: 'Photographer',
  image: '/images/nuevo-miembro.jpg',
  size: 'large',
},
```

---

## 🛠 Scripts disponibles

| Comando         | Descripción                     |
|-----------------|---------------------------------|
| `npm run dev`   | Servidor de desarrollo (HMR)    |
| `npm run build` | Build de producción             |
| `npm run preview` | Preview del build             |
