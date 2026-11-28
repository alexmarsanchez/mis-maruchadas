# Mis Maruchadas 💜
*Blog personal de mis vivencias y recuerdos, cada uno con una lección de la Biblia.*



## Escribir un relato nuevo
Entra en la carpeta src → content → relatos.
Ve a Add file → Create new file.
1. Copia `PLANTILLA-RELATO.md` dentro de `src/content/relatos/`.
2. Ponle un nombre sin espacios ni tildes (`mi-primer-invierno.md`).
3. Rellena título, fecha, versículo, paráfrasis y etiquetas, y escribe.
4. Guarda y sube el cambio a GitHub. La web se actualiza sola en 1–2 minutos.

## Los símbolos que más vas a usar

Escribes en GitHub   Se ve en el blog
**texto**	            texto en negrita
*texto*	              texto en cursiva
## Lo que aprendí	Subtítulo de sección
1. Primero	        Lista numerada (1, 2, 3…)
- Algo	            Lista con puntos
> Si algún día lees esto…	      Cita destacada
Una línea en blanco     Nuevo párrafo

## Verlo en mi ordenador antes de publicar
```
npm install      (solo la primera vez)
npm run dev
```
Abre http://localhost:4321/mis-maruchadas/

## Subirlo a GitHub (primera vez)
1. En github.com → **New repository** → nombre: `mis-maruchadas` → **Public** → *Create* (sin README).
2. En la carpeta del proyecto:
```
git init
git add .
git commit -m "Primer relato"
git branch -M main
git remote add origin https://github.com/alexmarsanchez/mis-maruchadas.git
git push -u origin main
```
3. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
4. Tu blog quedará en: https://alexmarsanchez.github.io/mis-maruchadas/

## Copias de seguridad
- GitHub ya guarda todo el historial.
- Una vez al mes: descarga el ZIP (botón verde **Code → Download ZIP**) y guárdalo en Google Drive y en un USB.
- Una vez al año: imprime los relatos (botón «Imprimir este relato» en cada página) o haz un libro.
