# VIBES Mini-Market — Final (Bootstrap + Minimal Landing)

Monorepo con **/api** (Express + TS, CommonJS) y **/web** (Next.js 14 + TS + Bootstrap 5), y tipos en **/shared**.

## 🚀 Cómo correr

### 1) Backend (API)
```bash
cd api
npm install
npm run dev    # http://localhost:3001
```

### 2) Frontend (Web)
```bash
cd web
npm install
# Mac/Linux
export NEXT_PUBLIC_API_BASE=http://localhost:3001
# Windows (CMD)
set NEXT_PUBLIC_API_BASE=http://localhost:3001
# Windows (PowerShell)
$env:NEXT_PUBLIC_API_BASE="http://localhost:3001"

npm run dev    # http://localhost:3000
```

## 🧱 Estructura
(ver carpetas y archivos principales dentro del zip)

## 🎨 Diseño (inspirado en Naturaily)
- **Bootstrap 5** para grilla y responsividad.
- **Landing minimal** en `/` con CTA a `/products`.
- **Grid responsive** (1 col. móvil, 2 col. tablet, 3–4 col. desktop).
- **Cards** con sombra, badges de stock y botón “Ver detalle”.
- **Detalle** responsive: imagen arriba en móvil / a la izquierda en desktop.
- **Paleta cálida** (marrón/beige) + tipografía Inter.

## 🔌 Endpoints API
- `GET /api/products?search=&sort=price|name&order=asc|desc&page=1&limit=12&available=true|false`
- `GET /api/products/:id`

## 🧠 Utilitario
`getTopCheapestAvailable(products, top=3)` en `api/src/utils.ts` y `web/lib/api.ts`.

## 📝 Notas
- Imágenes: placeholders (`/img/*.jpg`). Puedes poner ficheros reales en `web/public/img`.
