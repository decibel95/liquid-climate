# Liquid Climate has moved to Liquid Home

All four climate cards (dial, tile, badge and cluster) now live in [Liquid Home](https://github.com/decibel95/liquid-home), with the same card types and element names. Liquid Climate 0.16.0 is the last release of this plugin.

## Moving to Liquid Home

1. Install Liquid Home. On Home Assistant 2026.11 and newer, open Settings, Marketplace, search for **Liquid Home** and install it (the dashboard resource is added for you). On older versions, search for **Liquid Home** in HACS and download it. If the search does not find it, add `https://github.com/decibel95/liquid-home` as a custom repository (category Dashboard) and install it from there.
2. Remove the Liquid Climate resource: Settings, Dashboards, three dots, **Resources** (this only shows with advanced mode on, under your profile), delete the `liquid-climate.js` entry (or uninstall Liquid Climate in HACS or the Marketplace).
3. Reload the browser.

Your dashboards keep working unchanged: the card types (`custom:liquid-climate-card`, `custom:liquid-climate-tile`, `custom:liquid-climate-badge` and `custom:liquid-climate-cluster`) are the same in Liquid Home. The full guide is here: [Moving from Liquid Climate](https://decibel95.github.io/liquid-home/getting-started#moving-from-climate).

---

The rest of this page describes the legacy Liquid Climate plugin.

## Liquid Climate (legacy)

Liquid glass climate cards for Home Assistant: dial, tile, badge and cluster. They work with `climate`, `water_heater` and `humidifier` entities.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/decibel95/liquid-climate/main/docs/public/media/hero-light.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/decibel95/liquid-climate/main/docs/public/media/hero-dark.png">
  <img src="https://raw.githubusercontent.com/decibel95/liquid-climate/main/docs/public/media/hero-light.png" alt="The Liquid Climate dial, tile, badge and cluster cards" width="900">
</picture>

<sub>Dial, tile, badge and cluster on light glass; dark glass in dark mode.</sub>

Requires Home Assistant 2025.1 or newer.

<!-- ha-marketplace:exclude-start -->
## Install (legacy plugin)

New installs should use Liquid Home, see above. Only use these steps to keep the legacy plugin.

[![Open in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=decibel95&repository=liquid-climate&category=plugin)

**Home Assistant Marketplace (2026.11 and newer).** Open Settings, Marketplace, search for **Liquid Climate** and install it. The dashboard resource is added for you.

**HACS (older versions).** Search for **Liquid Climate** in HACS, download it and reload the browser. If the search does not find it, add `https://github.com/decibel95/liquid-climate` as a custom repository (category Dashboard).

**Manual.** Download `liquid-climate.js`, `liquid-inter.woff2` and `liquid-inter-OFL.txt` from the [latest release](https://github.com/decibel95/liquid-climate/releases/latest) and copy them to `/config/www/`. Then add `/local/liquid-climate.js` as a **JavaScript module** under Settings, Dashboards, Resources, and hard refresh. If the card does not update, see [Troubleshooting](https://decibel95.github.io/liquid-climate/troubleshooting).
<!-- ha-marketplace:exclude-end -->

## Use

Edit a dashboard, add a card and pick **Liquid Climate**. Or use YAML:

```yaml
type: custom:liquid-climate-card
entity: climate.living_room
```

## Documentation

All options, device detection, theming, languages and troubleshooting: [decibel95.github.io/liquid-climate](https://decibel95.github.io/liquid-climate/).

## Liquid family

<!-- When a new Liquid repo is created, add its row to this table in every Liquid README. -->

| Project | What it is |
| --- | --- |
| **Liquid Climate** (this repo, legacy) | Glass cards for climate, water heater and humidifier entities. Moved to Liquid Home |
| [Liquid Home](https://github.com/decibel95/liquid-home) | Glass cards for climate (the four Liquid Climate cards), lights, covers, fans, media players, sensors, devices, switches, locks, alarms, people, vacuums, numbers and selects (Home Assistant, HACS) |
| [liquid-core](https://github.com/decibel95/liquid-core) | Shared design library behind the Liquid cards (npm) |

## License

[MIT](LICENSE). The Liquid Inter font is under the SIL Open Font License 1.1 and the Lucide icons under ISC, see [NOTICE](NOTICE).
