// SoundCloud Widget API types
declare global {
  interface Window {
    SC: {
      Widget: {
        new (iframe: HTMLIFrameElement): SoundCloudWidget;
        Events: {
          READY: "ready";
          PLAY: "play";
          PAUSE: "pause";
          FINISH: "finish";
          ERROR: "error";
        };
      };
    };
  }
}

export interface SoundCloudWidget {
  load(url: string, options?: { auto_play?: boolean }): void;
  play(): void;
  pause(): void;
  seekTo(milliseconds: number): void;
  bind(eventName: string, listener: () => void): void;
  unbind(eventName: string): void;
  getCurrentSound(callback: (sound: SoundCloudSound) => void): void;
  getPosition(callback: (position: number) => void): void;
}

export interface SoundCloudSound {
  id: number;
  title: string;
  duration: number;
}

export {};
