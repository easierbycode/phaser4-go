import Phaser from 'https://cdn.skypack.dev/@phaserjs/phaser@4.0.0-rc.4';

// GameObject re-exports
export { Container } from './game-objects/container.ts';
export { Sprite } from './game-objects/sprite.ts';
export { Button } from './game-objects/button.ts';
export { Graphics } from './game-objects/graphics.ts';
export { SpecialBtn } from './game-objects/special-btn.ts';
export { ScorePopover } from './game-objects/score-popover.ts';
export { HUD } from './game-objects/hud.ts';
export { Character } from './game-objects/character.ts';
export { Item } from './game-objects/item.ts';
export { Enemy } from './game-objects/enemy.ts';
export { Boss } from './game-objects/boss.ts';
export { Scene } from './scene.ts';

// Audio
export { default as AudioManager } from './audio-manager.ts';

// Phaser namespace
export { default as Phaser } from 'https://cdn.skypack.dev/@phaserjs/phaser@4.0.0-rc.4';

// Renderer type constants
export const AUTO = Phaser.AUTO;
export const WEBGL = Phaser.WEBGL;
export const CANVAS = Phaser.CANVAS;
export const HEADLESS = Phaser.HEADLESS;
