import Phaser from 'https://cdn.skypack.dev/@phaserjs/phaser@4.0.0-rc.4';

type SoundRef = Phaser.Sound.BaseSound | undefined;

const AudioManager = {
  resource: {
    // currently playing bgm key
    bgm: null as string | null,
  } as { bgm: string | null } & Record<string, Phaser.Sound.BaseSound>,

  play(key: string) {
    const snd = (this.resource as any)[key] as SoundRef;
    if (snd && !snd.isPlaying) {
      snd.play();
    }
  },

  stop(key: string) {
    const snd = (this.resource as any)[key] as SoundRef;
    if (snd && snd.isPlaying) {
      snd.stop();
    }
  },

  bgmPlay(key: string, e: number, o: number) {
    if (this.resource.bgm) this.stop(this.resource.bgm);

    const snd = (this.resource as any)[key] as Phaser.Sound.BaseSound | undefined;
    if (!snd) return;

    if (!snd.isPlaying) {
      this.resource.bgm = key;

      const soundConfig: Phaser.Types.Sound.SoundConfig = {
        loop: true,
      };

      // Compute marker timings (samples @ 48k -> seconds)
      const start = e / 48000;
      const duration = o / 48000 - start;

      (snd as any).addMarker?.({
        name: "default",
        start,
        duration,
        config: soundConfig,
      });

      snd.play("default");
    }
  },
};

export default AudioManager;
