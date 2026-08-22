# Peruvian Stamps PWA — Arquitectura base

## Propósito

La PWA acompaña el pasaporte físico, sin reemplazarlo. Su papel inicial es mostrar el progreso del viajero, descubrir rutas, validar una estampa mediante código o QR y conservar una bitácora de recuerdos.

## Navegación inferior modular

La barra inferior toma como referencia la claridad funcional de las aplicaciones de mensajería: cinco destinos siempre visibles, etiquetas breves y una acción central destacada. No replica colores, formas ni interfaz de WhatsApp.

| Módulo | Rol | Estado en la base |
|---|---|---|
| **Pasaporte** | Inicio, avance total, sellos obtenidos y próximos hitos. | Implementado con datos demostrativos. |
| **Rutas** | Descubrimiento de colecciones y detalle de cada recorrido. | Implementado con datos demostrativos. |
| **Sellar** | Acción central para validar un código o abrir un lector QR futuro. | Implementado como flujo demostrativo por código. |
| **Bitácora** | Archivo de hitos, recuerdos y desbloqueos. | Implementado con datos demostrativos. |
| **Perfil** | Preferencias, modo viaje y acceso a aliados. | Implementado como estructura inicial. |

## Principios de experiencia

La barra debe respetar la zona segura del móvil, ser utilizable con una mano y mantener el módulo activo visible incluso en pantallas de baja altura. Las ilustraciones acuareladas se reservan para las rutas, los sellos y los momentos de logro; los controles conservan contraste y simplicidad editorial.

## Interacción física prevista

El canal inicial para añadir sellos será un **código único o QR** expuesto en estaciones autorizadas. Un beacon BLE puede enriquecer una futura aplicación nativa o integración con una app de terceros, pero no es requisito para el flujo base de la PWA debido a la compatibilidad inconsistente de Bluetooth en navegadores.

## Capas técnicas de esta versión

La PWA incluye manifiesto, modo de visualización independiente, color de tema, `service worker` y una caché de navegación/recursos consultados. No incluye registro de usuarios, sincronización de sellos, cámara ni captura de datos; esos elementos deben añadirse sobre un backend y reglas de validación antes del piloto público.
