import * as Phaser from "phaser";

export class ForestGameplayScene extends Phaser.Scene {
  private playerOrb!: Phaser.GameObjects.Arc;
  private targetOrb!: Phaser.GameObjects.Arc;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd?: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
  };
  private isBoss = false;

  constructor(isBoss = false) {
    super({ key: "ForestGameplayScene" });
    this.isBoss = isBoss;
  }

  init(data?: { isBoss?: boolean }) {
    if (data?.isBoss !== undefined) {
      this.isBoss = Boolean(data.isBoss);
    }
  }

  create() {
    const { width, height } = this.scale;

    // Deep forest night sky
    this.add.rectangle(width / 2, height / 2, width, height, 0x070d12);

    // Distant mountain/canopy silhouettes
    const bgLayer = this.add.graphics();
    bgLayer.fillStyle(0x0c1b1d, 0.85);
    for (let i = 0; i < 8; i++) {
      const x = (width / 7) * i;
      bgLayer.fillTriangle(x - 90, height, x, height * 0.35, x + 90, height);
    }

    // Ground altar line
    this.add.rectangle(width / 2, height - 24, width, 48, 0x0b1318);
    this.add.rectangle(width / 2, height - 48, width, 2, 0xd4af37, 0.25);

    // Ambient fireflies
    for (let i = 0; i < 24; i++) {
      const fx = Phaser.Math.Between(20, width - 20);
      const fy = Phaser.Math.Between(20, height - 70);
      const firefly = this.add.circle(
        fx,
        fy,
        Phaser.Math.Between(1, 3),
        i % 3 === 0 ? 0xd4af37 : 0x2dd4bf,
        0.55
      );
      this.tweens.add({
        targets: firefly,
        y: fy - Phaser.Math.Between(12, 30),
        alpha: { from: 0.2, to: 0.8 },
        duration: Phaser.Math.Between(1800, 3400),
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
      });
    }

    // Player Spirit Orb
    this.playerOrb = this.add.circle(width * 0.2, height * 0.56, 22, 0x2dd4bf, 0.9);
    const playerAura = this.add.circle(
      width * 0.2,
      height * 0.56,
      36,
      0x2dd4bf,
      0.18
    );
    this.tweens.add({
      targets: [this.playerOrb, playerAura],
      y: height * 0.56 - 10,
      duration: 1600,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });

    // Target (Rune Crystal or Boss)
    const targetColor = this.isBoss ? 0xe11d48 : 0xd4af37;
    const targetRadius = this.isBoss ? 38 : 24;
    this.targetOrb = this.add.circle(
      width * 0.8,
      height * 0.52,
      targetRadius,
      targetColor,
      0.9
    );
    const targetAura = this.add.circle(
      width * 0.8,
      height * 0.52,
      targetRadius + 18,
      targetColor,
      0.18
    );
    this.tweens.add({
      targets: [this.targetOrb, targetAura],
      y: height * 0.52 - 12,
      duration: 1900,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = {
        W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      };
    }
  }

  update() {
    if (!this.playerOrb || !this.cursors || !this.wasd) return;
    const speed = 3;
    if (this.cursors.left.isDown || this.wasd.A.isDown) {
      this.playerOrb.x = Math.max(40, this.playerOrb.x - speed);
    }
    if (this.cursors.right.isDown || this.wasd.D.isDown) {
      this.playerOrb.x = Math.min(this.scale.width * 0.55, this.playerOrb.x + speed);
    }
    if (this.cursors.up.isDown || this.wasd.W.isDown) {
      this.playerOrb.y = Math.max(36, this.playerOrb.y - speed);
    }
    if (this.cursors.down.isDown || this.wasd.S.isDown) {
      this.playerOrb.y = Math.min(this.scale.height - 60, this.playerOrb.y + speed);
    }
  }

  public triggerCorrectEffect() {
    if (!this.playerOrb || !this.targetOrb) return;

    const projectile = this.add.circle(
      this.playerOrb.x,
      this.playerOrb.y,
      8,
      0xd4af37,
      1
    );

    this.tweens.add({
      targets: projectile,
      x: this.targetOrb.x,
      y: this.targetOrb.y,
      duration: 280,
      ease: "Cubic.easeIn",
      onComplete: () => {
        projectile.destroy();
        this.cameras.main.shake(140, 0.006);
        const burst = this.add.circle(
          this.targetOrb.x,
          this.targetOrb.y,
          12,
          0xd4af37,
          0.7
        );
        this.tweens.add({
          targets: burst,
          scale: 3.5,
          alpha: 0,
          duration: 320,
          onComplete: () => burst.destroy(),
        });
      },
    });
  }

  public triggerWrongEffect() {
    if (!this.playerOrb) return;
    this.cameras.main.shake(180, 0.009);
    const flash = this.add.circle(
      this.playerOrb.x,
      this.playerOrb.y,
      32,
      0xe11d48,
      0.55
    );
    this.tweens.add({
      targets: flash,
      scale: 2,
      alpha: 0,
      duration: 300,
      onComplete: () => flash.destroy(),
    });
  }
}
