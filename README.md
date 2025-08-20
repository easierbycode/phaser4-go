# phaser4-go

**Phaser 4 GameObject Wrappers for Deno / JSR**

Thin TypeScript wrappers around Phaser 4 RC4 GameObjects,
plus a tiny `AudioManager` utility for BGM and basic sound control.

## Install / Import

```ts
import { Sprite, Scene, AUTO, AudioManager } from "@easierbycode/phaser4-go@1.0.1";
```

## Quick Start

```ts
import { Scene, Sprite, AUTO, Phaser, AudioManager } from "@easierbycode/phaser4-go";

class MyScene extends Scene {
  preload() {
    this.load.image("logo", "logo.png");
    this.load.audio("stage1", "stage1.ogg");
  }
  create() {
    const logo = new Sprite(this, 400, 300, "logo");
    this.add.existing(logo);

    // Register sound and play BGM loop
    const bgm = this.sound.add("stage1");
    AudioManager.resource["stage1"] = bgm;
    AudioManager.bgmPlay("stage1", 0, 48000 * 60); // loop first 60s
  }
}

new Phaser.Game({
  type: AUTO,
  width: 800,
  height: 600,
  scene: MyScene
});
```

## AudioManager

Minimal audio utility for background music (BGM) and simple sound control.

```ts
import { AudioManager } from "@easierbycode/phaser4-go";

// After loading sounds in a Scene:
const bgm = this.sound.add("stage1");
AudioManager.resource["stage1"] = bgm;

// Play once
AudioManager.play("stage1");

// Loop a segment using sample positions at 48 kHz.
// e = loop start sample, o = loop end sample
AudioManager.bgmPlay("stage1", 0, 48000 * 60);

// Stop
AudioManager.stop("stage1");
```

## Publishing

Push a version tag (e.g. `v1.0.1`) to the linked GitHub repo.
The workflow in `.github/workflows/publish.yml` runs `npx jsr publish`.
