# gw2-class-icons

This repository provides optimized and enhanced Guild Wars 2 (GW2) wiki class icons tailored for use in applications and Discord servers. It collects high-resolution reinterpretations, losslessly optimized assets, and ready-to-use sizes so developers and community maintainers can quickly add crisp class icons to apps, bots, and emoji collections.

**Purpose**
- Provide a single source of truth for GW2 class icons optimized for different targets (apps, web, Discord).
- Maintain high-quality assets while reducing file size and ensuring transparent backgrounds and consistent naming.

**Contents**
- `wiki/high-res/`: brand-new, high-resolution reinterpretations of the existing GW2 wiki icons.
- `wiki/optimized/`: losslessly optimized and resized versions intended for production use, generated via an enhanced script.
- `wiki/raw/`: the actual GW2 wiki icons in their original form.

**Usage**
- These icons are provided as-is for free usage within the bounds of the original rights holders.
- Not intended for monetary use or redistribution.

**npm package**

```bash
npm install gw2-class-icons
```

```js
const { getIconPath, hasIcon, iconNames, iconSizes } = require("gw2-class-icons");

const guardian40 = getIconPath("Guardian", "40px");
// => "wiki/40px/Guardian.png"

const guardianAbsolute = getIconPath("Guardian", "40px", { absolute: true });
// => "/.../node_modules/gw2-class-icons/wiki/40px/Guardian.png"

const exists = hasIcon("Guardian", "svg");
// => true
```

Boon and condition icons come as SVG (default) and PNG. Names are case-insensitive:

```js
const { getBoonPath, getConditionPath, boonNames, conditionNames } = require("gw2-class-icons");

getBoonPath("Might");
// => "boons/svg/might.svg"

getConditionPath("burning", "png", { absolute: true });
// => "/.../node_modules/gw2-class-icons/conditions/png/burning.png"
```

- Boons: aegis, alacrity, fury, might, protection, quickness, regeneration, resistance, resolution, stability, swiftness, vigor
- Conditions: bleeding, blind, burning, chilled, confusion, crippled, fear, immobile, poison, slow, taunt, torment, vulnerability, weakness

You can also reference files directly from the package:

- `gw2-class-icons/wiki/20px/Guardian.png`
- `gw2-class-icons/wiki/40px/Guardian.png`
- `gw2-class-icons/wiki/150px/Guardian.png`
- `gw2-class-icons/wiki/high-res/Guardian.png`
- `gw2-class-icons/wiki/raw/Guardian.png`
- `gw2-class-icons/wiki/svg/Guardian.svg`
- `gw2-class-icons/boons/svg/might.svg`
- `gw2-class-icons/conditions/png/burning.png`

**Optimization notes**
- Images are optimized to preserve visual fidelity while minimizing bytes. Formats include PNG (lossless) and optionally WebP for modern apps.
- Keep transparency intact for overlay use in UIs and messaging apps.

**Contributing**
- Add new or improved icons to `wiki/raw/` or `wiki/high-res/` and open a PR with a short description of the source and intended output sizes.
- If you have a bulk optimization script or CI step, include it in the PR so others can reproduce results.

**Credits & License**
- Icons originate from the GW2 wiki; respect the original wiki licensing and attribution requirements.
- This repository is intended to redistribute optimized builds for convenience — include attribution where required and follow the wiki's license terms.
- Legal disclosure: © ArenaNet LLC. All rights reserved. NCSOFT, ArenaNet, Guild Wars, Guild Wars 2, GW2, Heart of Thorns, Path of Fire, End of Dragons, Secrets of the Obscure, Janthir Wilds, Visions of Eternity, and all associated logos, designs, and composite marks are trademarks or registered trademarks of NCSOFT Corporation. All other trademarks are the property of their respective owners.

**Class Icon Table**
| class | Raw (20px) | Optimized (40px) | Enhanced (150px+) |
| --- | --- | --- | --- |
| Amalgam | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Amalgam.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Amalgam.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Amalgam.png?v=20260205-3' height='150' /> |
| Antiquary | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Antiquary.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Antiquary.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Antiquary.png?v=20260205-3' height='150' /> |
| Berserker | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Berserker.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Berserker.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Berserker.png?v=20260205-3' height='150' /> |
| Bladesworn | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Bladesworn.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Bladesworn.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Bladesworn.png?v=20260205-3' height='150' /> |
| Catalyst | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Catalyst.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Catalyst.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Catalyst.png?v=20260205-3' height='150' /> |
| Chronomancer | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Chronomancer.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Chronomancer.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Chronomancer.png?v=20260205-3' height='150' /> |
| Conduit | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Conduit.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Conduit.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Conduit.png?v=20260205-3' height='150' /> |
| Daredevil | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Daredevil.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Daredevil.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Daredevil.png?v=20260205-3' height='150' /> |
| Deadeye | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Deadeye.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Deadeye.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Deadeye.png?v=20260205-3' height='150' /> |
| Dragonhunter | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Dragonhunter.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Dragonhunter.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Dragonhunter.png?v=20260205-3' height='150' /> |
| Druid | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Druid.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Druid.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Druid.png?v=20260205-3' height='150' /> |
| Elementalist | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Elementalist.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Elementalist.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Elementalist.png?v=20260205-3' height='150' /> |
| Engineer | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Engineer.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Engineer.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Engineer.png?v=20260205-3' height='150' /> |
| Evoker | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Evoker.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Evoker.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Evoker.png?v=20260205-3' height='150' /> |
| Firebrand | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Firebrand.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Firebrand.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Firebrand.png?v=20260205-3' height='150' /> |
| Galeshot | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Galeshot.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Galeshot.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Galeshot.png?v=20260205-3' height='150' /> |
| Guardian | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Guardian.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Guardian.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Guardian.png?v=20260205-3' height='150' /> |
| Harbinger | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Harbinger.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Harbinger.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Harbinger.png?v=20260205-3' height='150' /> |
| Herald | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Herald.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Herald.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Herald.png?v=20260205-3' height='150' /> |
| Holosmith | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Holosmith.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Holosmith.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Holosmith.png?v=20260205-3' height='150' /> |
| Luminary | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Luminary.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Luminary.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Luminary.png?v=20260205-3' height='150' /> |
| Mechanist | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Mechanist.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Mechanist.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Mechanist.png?v=20260205-3' height='150' /> |
| Mesmer | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Mesmer.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Mesmer.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Mesmer.png?v=20260205-3' height='150' /> |
| Mirage | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Mirage.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Mirage.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Mirage.png?v=20260205-3' height='150' /> |
| Necromancer | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Necromancer.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Necromancer.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Necromancer.png?v=20260205-3' height='150' /> |
| Paragon | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Paragon.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Paragon.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Paragon.png?v=20260205-3' height='150' /> |
| Ranger | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Ranger.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Ranger.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Ranger.png?v=20260205-3' height='150' /> |
| Reaper | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Reaper.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Reaper.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Reaper.png?v=20260205-3' height='150' /> |
| Renegade | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Renegade.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Renegade.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Renegade.png?v=20260205-3' height='150' /> |
| Revenant | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Revenant.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Revenant.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Revenant.png?v=20260205-3' height='150' /> |
| Ritualist | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Ritualist.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Ritualist.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Ritualist.png?v=20260205-3' height='150' /> |
| Scourge | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Scourge.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Scourge.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Scourge.png?v=20260205-3' height='150' /> |
| Scrapper | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Scrapper.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Scrapper.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Scrapper.png?v=20260205-3' height='150' /> |
| Soulbeast | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Soulbeast.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Soulbeast.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Soulbeast.png?v=20260205-3' height='150' /> |
| Specter | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Specter.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Specter.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Specter.png?v=20260205-3' height='150' /> |
| Spellbreaker | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Spellbreaker.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Spellbreaker.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Spellbreaker.png?v=20260205-3' height='150' /> |
| Tempest | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Tempest.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Tempest.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Tempest.png?v=20260205-3' height='150' /> |
| Thief | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Thief.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Thief.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Thief.png?v=20260205-3' height='150' /> |
| Troubadour | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Troubadour.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Troubadour.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Troubadour.png?v=20260205-3' height='150' /> |
| Untamed | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Untamed.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Untamed.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Untamed.png?v=20260205-3' height='150' /> |
| Vindicator | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Vindicator.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Vindicator.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Vindicator.png?v=20260205-3' height='150' /> |
| Virtuoso | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Virtuoso.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Virtuoso.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Virtuoso.png?v=20260205-3' height='150' /> |
| Warrior | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Warrior.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Warrior.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Warrior.png?v=20260205-3' height='150' /> |
| Weaver | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Weaver.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Weaver.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Weaver.png?v=20260205-3' height='150' /> |
| Willbender | ![](https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/20px/Willbender.png?v=20260205-3) | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/40px/Willbender.png?v=20260205-3' height='40' /> | <img src='https://raw.githubusercontent.com/darkharasho/gw2-class-icons/main/wiki/150px/Willbender.png?v=20260205-3' height='150' /> |
