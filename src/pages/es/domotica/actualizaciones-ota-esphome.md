---
layout: ../../../layouts/EsPost.astro
title: Actualizaciones OTA ESPHome sin cable
description: "Actualiza un ESP32 por Wi-Fi con ESPHome: bloque ota:, contraseña, Home Assistant, modo seguro y recuperación si falla la subida."
heroImage: "/images/illustrations/esp32-esphome-capteur-temperature.webp"
updated: "30 de octubre de 2026"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La respuesta en 30 segundos</h2>
<p>La <strong>OTA</strong> (actualización «por el aire») reinstala el firmware de un ESP32 ya flasheado por USB, sin desmontarlo. Mantenga <code>ota:</code> y <code>safe_mode</code> en el YAML, trabaje en la misma red local que la placa y, si la compilación falla, vuelva al último YAML bueno o al cable serie.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/esp32-esphome-capteur-temperature.webp" alt="ESP32 con ESPHome listo para actualización OTA" width="1200" height="675" loading="lazy" decoding="async" /></figure>
</section>

**OTA** significa actualizar el programa del microcontrolador **por Wi‑Fi**, sin volver al PC con un cable USB. En un sensor empotrado en un falso techo, una placa tras un interruptor o una electroválvula en el jardín, eso marca la diferencia: editas el YAML desde el portátil y la placa se reprograma sola.

**Resultado esperado:** firmware nuevo instalado sin cable y un plan B si la subida se corta. **Duración:** unos 10 minutos. **Dificultad:** principiante.

## Requisitos previos

- Dispositivo flasheado **al menos una vez por USB** con un YAML que incluya `ota:` ([primer flasheo](/es/domotica/flashear-esp32-esphome/)).
- Placa encendida, en la misma Wi‑Fi **2,4 GHz** y visible como «Online» en ESPHome.
- Ordenador con ESPHome Device Builder o el complemento ESPHome en Home Assistant, **en la misma subred** que el ESP32 (evite VLAN de invitados aisladas).

## Activar la OTA en el YAML

Los ejemplos del sitio suelen llevar este bloque:

```yaml
ota:
  - platform: esphome
    password: !secret ota_password

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password
  ap:
    ssid: "mi-dispositivo Fallback"
    password: !secret ap_password

captive_portal:
```

La contraseña impide que otra máquina de la LAN envíe firmware a su placa. Los bloques `ap` y `captive_portal` levantan un Wi‑Fi de emergencia si la red habitual no responde; útil para corregir la SSID sin abrir la caja.

ESPHome activa el **modo seguro** (*safe mode*) tras varios reinicios seguidos sin arranque estable (suele ser 10 por defecto): la placa queda en un firmware mínimo que **solo acepta OTA** hasta que instale un YAML corregido. No lo desactive en nodos empotrados.

## Actualizar desde ESPHome Device Builder

1. Edite el YAML (por ejemplo `update_interval` de un sensor).
2. **Instalar** (o **⋮ → Instalar**).
3. Elija **Por cable inalámbrico** (*Wirelessly*).
4. Espere compilación y subida; al terminar la placa se reinicia.

Por terminal, `esphome run mi-dispositivo.yaml` ofrece la misma elección y localiza el nodo en la red.

**Comprobación:** en los logs vuelve el Wi‑Fi y la API de Home Assistant; en **Ajustes → Dispositivos y servicios**, la entidad ESPHome refleja la nueva versión del complemento.

## Si falla la OTA

| Síntoma | Qué probar |
|---|---|
| No resuelve `.local` (mDNS) | `use_address: 192.168.x.x` bajo `wifi:` y reserva DHCP en el router |
| Contraseña rechazada | Contraseña cambiada en YAML → un flasheo USB con la nueva clave |
| Subida al 30–80 % y corte | Señal débil, router lejos → acerque la placa o use IP fija |
| «Offline» en ESPHome | Alimentación USB estable; no está en la red de invitados aislada |
| Compila pero no envía | Cortafuegos bloqueando el **puerto 3232** entre PC y placa |

Recuperación sin desmontar:

- **Modo seguro:** corrija el YAML y reinstale por OTA.
- **Wi‑Fi fallback:** conéctese al AP «Fallback», portal cautivo y suba un `.bin` o elija red.
- **Último recurso:** [flasheo USB](/es/domotica/flashear-esp32-esphome/) con el último `.bin` conocido bueno.

## Seguridad

- Contraseña OTA obligatoria en LAN compartida (oficina, piso de estudiantes).
- **No** redirija el puerto 3232 desde el router hacia Internet.
- Guarde la clave de cifrado de `api:` como un secreto; sin ella Home Assistant no se reconecta.
- Tras actualizar ESPHome, lea el [changelog](https://esphome.io/changelog/) por rupturas de compatibilidad antes de recompilar todos los nodos.

Siguiente: [proyectos ESP32](/es/domotica/proyectos-esp32-domotica/) y [cableado GPIO](/es/domotica/bases-cableado-esp32-gpio/).

<small>Actualizado el 30 de octubre de 2026. Valores por defecto según [documentación OTA ESPHome](https://esphome.io/components/ota/esphome/).</small>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<p>Active OTA en cada nodo que no quiera desatornillar; pruebe una actualización en mesa con la placa al alcance del router antes de cerrar la caja definitiva.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Preguntas frecuentes</h2>
<details class="gt-fold gt-fold--faq"><summary>¿Es segura la OTA sin tener el USB a mano?</summary><p>Sí si el primer flasheo incluyó <code>ota:</code>, la Wi‑Fi es fiable y mantiene el modo seguro: un YAML malo no «ladrilla» la placa para siempre.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Y si la OTA falla a medias?</summary><p>Modo seguro, Wi‑Fi de respaldo o flasheo USB con el último YAML o <code>.bin</code> que funcionaba.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Home Assistant dispara la OTA solo?</summary><p>Compila y envía el complemento ESPHome (o el Device Builder en el PC); Home Assistant no sustituye a ese paso de compilación.</p></details>
</section>