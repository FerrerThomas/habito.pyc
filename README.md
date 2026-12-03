# 🥐 Habito — Panadería & Café

Es la web de Habito, una panadería y café de La Plata. Tiene la portada con el lugar, el menú completo por categorías (panes, facturas, laminados y café), la ficha de cada producto y un carrito para armar el pedido y mandarlo por WhatsApp. Además tiene un panel de administración para cargar y editar productos y categorías.

👉 **Mirala acá:** https://habito-pyc.vercel.app

> 💡 Si la base de datos no está disponible, la web entra en **modo demo**: muestra el menú de ejemplo que está en el código (con un aviso arriba) y el carrito funciona igual. Lo único que no anda en ese modo es el panel de administración.

## Capturas

| Inicio | Menú |
|---|---|
| ![Inicio](docs/capturas/inicio.png) | ![Menú](docs/capturas/menu.png) |
| **Ficha de producto** | **Carrito** |
| ![Detalle de producto](docs/capturas/detalle.png) | ![Carrito](docs/capturas/carrito.png) |

## ¿Qué tiene?

- **Portada** con fotos del lugar, productos favoritos, dirección y horarios.
- **Menú** con filtro por categoría y precio de cada producto.
- **Ficha de producto** con fotos, descripción, etiquetas y selector de cantidad.
- **Carrito** que se guarda en el navegador y arma el mensaje del pedido para mandarlo por **WhatsApp**.
- **Panel de administración** (`/admin`, con login) para crear, editar y borrar productos y categorías, y subir fotos.

## ¿Con qué está hecho?

- **React + Vite**, con **Tailwind** y **React Router**
- **Supabase** para la base de datos, el login del panel y las fotos
- Deploy en **Vercel**

## Correrla en tu compu

```bash
npm install
npm run dev
```

Y abrís http://localhost:5173.

Para usar la base real creá un `.env` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. Sin eso arranca directo en modo demo.
