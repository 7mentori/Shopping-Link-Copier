<h1 align="center"><img src="../icons/icon48.png" width="34" alt=""> Shopping Link Copier</h1>

[繁體中文](../README.md) · [English](README.en.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · **Español**

Copia en un clic el título y el enlace de un producto de 10 tiendas de Taiwán. Pégalos en tus notas o en un mensaje.

**[Descargar versión preliminar · v1.0.1 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip)**　·　[Última versión estable](https://github.com/7mentori/Shopping-Link-Copier/releases/latest)　·　[Historial de cambios](../CHANGELOG.md)　·　[MIT](../LICENSE)

![Ficha de TRPLUS con el botón flotante y la confirmación de copia en español a la derecha](images/es/copy.png)

### Resultado al pegar

En el enlace de la captura, la extensión eliminó `?utm_source=readme` y conservó el identificador del producto `014384440`.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

## Instalar en Chrome 102+

1. Descarga el ZIP de la versión preliminar y descomprímelo en una carpeta que vayas a conservar.
2. Abre `chrome://extensions` en Chrome y activa el **Modo de desarrollador**.
3. Haz clic en **Cargar descomprimida** y selecciona la carpeta que contiene directamente `manifest.json`. Actualiza las pestañas de productos que ya tengas abiertas.

## Copiar y mover el botón

Abre la ficha de un producto. Pulsa el **botón flotante** de la derecha o el **icono de la extensión** de la barra de herramientas y pega el resultado en una nota o mensaje. Puedes fijar el icono desde el menú Extensiones de Chrome.

Arrastra el botón para moverlo. La posición se guarda automáticamente. En esta captura aparece junto al título.

![Botón de copia situado entre el título del producto y el icono del corazón](images/zh_TW/position.png)

## Personalizar la copia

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

![Opciones en español con la vista previa del formato y los interruptores de las diez tiendas](images/es/settings.png)

</details>

## Sitios compatibles

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

La interfaz sigue el idioma de Chrome. Está disponible en español, inglés, chino tradicional y simplificado, japonés, coreano y francés. Para los demás idiomas se usa el inglés. Los nombres de los productos se conservan en el idioma original.

## Privacidad y limitaciones

La extensión procesa los datos en el navegador y guarda los ajustes localmente. No envía información de los productos a servicios externos. Solo solicita permiso de escritura en el portapapeles.

Abre la ficha de un producto en lugar de una categoría o una página de resultados. Si no aparece el botón, comprueba los ajustes de la tienda y del botón y espera a que termine la carga. Los cambios de diseño, el inicio de sesión o una verificación pueden afectar a la detección. Antes de compartir una variante, abre el enlace para comprobar el color o la talla.

## Desarrollo y pruebas

Carga el código directamente, sin compilar. Ejecuta el siguiente comando con Node.js desde la raíz del repositorio. Las pruebas simulan páginas y las API de Chrome. Para comprobar los sitios reales, consulta el [plan de pruebas](../TEST_PLAN.md).

```bash
node --test tests/test-*.js
```
