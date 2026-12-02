/**
 * Audio playback manager loading custom sound files from /public/sound-effects/.
 * Replace any file in /public/sound-effects/ with your own audio using the same filename.
 */
const BASE_URL = import.meta.env.BASE_URL || './';

export const SOUND_FILES = {
  backgroundMusic: `${BASE_URL}sound-effects/background-music.wav`,
  wasted: `${BASE_URL}sound-effects/wasted.wav`,
  respect: `${BASE_URL}sound-effects/respect.wav`,
} as const;

class SoundManager {
  private bgAudio: HTMLAudioElement | null = null;
  private activeSfx: HTMLAudioElement | null = null;
  private muted = false;
  private bgStarted = false;

  private ensureBgAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.bgAudio) {
      this.bgAudio = new Audio(SOUND_FILES.backgroundMusic);
      this.bgAudio.loop = true;
      this.bgAudio.volume = 0.35;
    }
    return this.bgAudio;
  }

  private resumeBgIfReady(): void {
    if (this.muted || !this.bgStarted || this.activeSfx) return;
    const bg = this.ensureBgAudio();
    if (!bg) return;
    bg.play().catch(() => {
      // Autoplay may wait until next user interaction on mobile browsers
    });
  }

  public stopActiveSfx(): void {
    if (!this.activeSfx) return;
    const sfx = this.activeSfx;
    this.activeSfx = null;
    sfx.onended = null;
    sfx.onerror = null;
    sfx.pause();
    sfx.currentTime = 0;
  }

  public resumeBackgroundMusic(): void {
    this.stopActiveSfx();
    this.resumeBgIfReady();
  }

  private playExclusiveSfx(src: string): void {
    if (typeof window === 'undefined') return;

    // Stop any previous SFX and pause background music so sounds never overlap
    this.stopActiveSfx();
    if (this.bgAudio && !this.bgAudio.paused) {
      this.bgAudio.pause();
    }

    if (this.muted) return;

    const sfx = new Audio(src);
    sfx.volume = 0.85;
    this.activeSfx = sfx;

    const handleFinish = () => {
      if (this.activeSfx !== sfx) return;
      this.activeSfx = null;
      sfx.onended = null;
      sfx.onerror = null;
      this.resumeBgIfReady();
    };

    sfx.onended = handleFinish;
    sfx.onerror = handleFinish;
    sfx.play().catch(handleFinish);
  }

  public startBackgroundMusic(): void {
    this.bgStarted = true;
    this.resumeBgIfReady();
  }

  public stopBackgroundMusic(): void {
    this.bgStarted = false;
    this.stopActiveSfx();
    if (this.bgAudio) {
      this.bgAudio.pause();
      this.bgAudio.currentTime = 0;
    }
  }

  public playWasted(): void {
    this.playExclusiveSfx(SOUND_FILES.wasted);
  }

  public playRespect(): void {
    this.playExclusiveSfx(SOUND_FILES.respect);
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute) {
      this.stopActiveSfx();
      if (this.bgAudio) {
        this.bgAudio.pause();
      }
    } else {
      this.resumeBgIfReady();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }
}

export const soundEngine = new SoundManager();
