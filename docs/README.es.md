<p align="center">
  <a href="../README.md">English</a> · <a href="../README.zh-TW.md">繁體中文</a> · <a href="README.zh_CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <strong>Español</strong>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="72" alt="Logotipo de Shopping Link Copier">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  Copia en un clic el título y el enlace de un producto de 10 tiendas de Taiwán. Pégalos en un chat, una lista de compras o una comparativa de precios.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="Última versión estable"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="Última versión, incluidas las preliminares"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="Licencia MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>Versión preliminar v1.0.1 · Extensión ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>Versión estable v1.0.0 · Código fuente ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">Notas de la versión · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">Todas las versiones</a>
</p>

![Ficha de TRPLUS con el botón flotante y la confirmación de copia en español a la derecha](screenshots/chrome-copy-es.png)

*Ficha de TRPLUS en Chrome. Al pulsar el botón que se ha movido junto al título, aparece una confirmación abajo a la derecha. Las capturas corresponden a la versión preliminar.*

[Instalación](#instalación) · [Copia](#copia) · [Ajustes](#ajustes) · [Tiendas](#tiendas) · [Preguntas frecuentes](#preguntas-frecuentes) · [Desarrollo](#desarrollo) · [Cambios](#cambios)

## Instalación

Usa Chrome 102 o posterior para ordenadores con Windows, macOS o Linux. El mismo ZIP sirve para todas las arquitecturas. No necesitas compilar ni crear una cuenta.

1. Descomprime un solo ZIP en una carpeta permanente. Con la versión estable, abre la subcarpeta `Shopping-Link-Copier`. En la versión preliminar, `manifest.json` está en la raíz de la carpeta extraída.
2. Abre `chrome://extensions` en Chrome y activa el **Modo de desarrollador**.
3. Haz clic en **Cargar descomprimida** y selecciona la carpeta que contiene directamente `manifest.json`. Actualiza las pestañas de productos que ya tengas abiertas.

> Para actualizar, sustituye los archivos en la misma carpeta y pulsa «Volver a cargar» en Chrome. Mantén instalada la extensión para conservar tus ajustes.

## Copia

Abre la ficha de un producto. Pulsa el **botón flotante** de la derecha o el **icono de la extensión** de la barra de herramientas y pega el resultado en una nota o mensaje. Puedes fijar el icono desde el menú Extensiones de Chrome.

### Resultado al pegar

En el enlace de la captura, la extensión eliminó `?utm_source=readme` y conservó el identificador del producto `014384440`.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

Arrastra el botón para moverlo. La posición se guarda automáticamente. En esta captura aparece junto al título.

![Botón de copia situado entre el título del producto y el icono del corazón](screenshots/chrome-drag.png)

## Ajustes

En el menú Extensiones de Chrome, abre las **Opciones** de la extensión. Los cambios se guardan automáticamente.

| Ajuste | Valor inicial | Función |
| --- | --- | --- |
| Botón flotante | Activado | Ocúltalo o restablece su posición. La barra de herramientas sigue funcionando. |
| Tienda | Activada | Añade el nombre de la tienda entre corchetes antes del título. |
| Línea en blanco | Activada | Añade dos saltos de línea tras la URL para separar los productos. |
| Confirmación | 2 segundos | Desactívala o elige 1, 2, 3 o 5 segundos. |
| Sitios compatibles | Todos activos | Al desactivar una tienda se bloquean los dos métodos de copia para ese sitio. |

<details>
<summary>Ver todos los ajustes</summary>

![Opciones en español con la vista previa del formato y los interruptores de las diez tiendas](screenshots/chrome-settings-es.png)

</details>

## Tiendas

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

La interfaz sigue el idioma de Chrome. Está disponible en español, inglés, chino tradicional y simplificado, japonés, coreano y francés. Para los demás idiomas se usa el inglés. Los nombres de los productos se conservan en el idioma original.

## Preguntas frecuentes

### ¿Por qué no aparece el botón o se copia un título incorrecto?

Abre la ficha de un producto en lugar de una categoría o una página de resultados. Si no aparece el botón, comprueba los ajustes de la tienda y del botón y espera a que termine la carga. Los cambios de diseño, el inicio de sesión o una verificación pueden afectar a la detección. Antes de compartir una variante, abre el enlace para comprobar el color o la talla.

### ¿Puedo copiar sin el nombre de la tienda?

Desactiva la opción de añadir la tienda. El título y la URL seguirán en líneas separadas. Para pegar el siguiente producto justo debajo, desactiva también la línea en blanco.

### ¿Qué pasa con el seguimiento y los identificadores?

La extensión elimina los parámetros de seguimiento habituales. La versión preliminar convierte los enlaces de Shopee a `/product/{shopId}/{itemId}` y comprueba `gdid` en las páginas `gdsale.asp` de Yahoo. Si la URL canónica lleva a otro producto, se usa la URL del producto actual.

### Privacidad y limitaciones

La extensión procesa los datos en el navegador y guarda los ajustes localmente. No envía información de los productos a servicios externos. Solo solicita permiso de escritura en el portapapeles.

## Desarrollo

La barra de herramientas llama al service worker de `background/`. Ambos botones gestionan la copia en `content/`. El módulo `core/` detecta la página y verifica el título y la URL con los analizadores de cada sitio en `parsers/`. El módulo `options/` guarda los ajustes en `chrome.storage.local`.

Probado con Node.js 24. Carga el código directamente, sin compilar. Ejecuta el siguiente comando con Node.js desde la raíz del repositorio. Las pruebas simulan páginas y las API de Chrome. Para comprobar los sitios reales, consulta el [plan de pruebas](../TEST_PLAN.md).

```bash
node --test tests/test-*.js
```

## Cambios

**[v1.0.1 · Versión preliminar](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
Mejora la validación de enlaces y la detección en Shopee y Yahoo. Ofrece siete idiomas y conserva las opciones de copia desactivadas al actualizar.

**[v1.0.0 · Versión estable](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
Diez tiendas, dos formas de copiar e interfaz en inglés y chino tradicional.

[Historial completo](../CHANGELOG.md) · [Todas las versiones](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

Autor · [7mentori](https://github.com/7mentori)　/　Licencia · [MIT](../LICENSE)
