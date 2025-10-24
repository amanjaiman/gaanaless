import { useEffect, useRef, useState, useCallback } from "react";
import type { SoundCloudWidget } from "../types/soundcloud";

export const useSoundCloudPlayer = (soundcloudUrl: string) => {
  const widgetRef = useRef<SoundCloudWidget | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const playTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.SC) return;

    // Wait for iframe to be in DOM
    const checkIframe = setInterval(() => {
      const iframe = document.getElementById("sc-widget") as HTMLIFrameElement;
      if (iframe) {
        clearInterval(checkIframe);

        iframeRef.current = iframe;
        const widget = new window.SC.Widget(iframe);
        widgetRef.current = widget;

        widget.bind(window.SC.Widget.Events.READY, () => {
          // Reset ready state when loading new song
          setIsReady(false);
          widget.load(soundcloudUrl, { auto_play: false });

          // Check when the song is actually loaded and ready
          const checkLoaded = setInterval(() => {
            widget.getCurrentSound((sound) => {
              if (sound && sound.duration) {
                clearInterval(checkLoaded);
                setIsReady(true);
              }
            });
          }, 100);

          // Fallback timeout
          setTimeout(() => {
            clearInterval(checkLoaded);
            setIsReady(true);
          }, 3000);
        });

        widget.bind(window.SC.Widget.Events.PLAY, () => {
          setIsPlaying(true);
        });

        widget.bind(window.SC.Widget.Events.PAUSE, () => {
          setIsPlaying(false);
        });

        widget.bind(window.SC.Widget.Events.FINISH, () => {
          setIsPlaying(false);
        });
      }
    }, 100);

    return () => {
      clearInterval(checkIframe);
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }
    };
  }, [soundcloudUrl]);

  const playForDuration = useCallback(
    (durationInSeconds: number) => {
      if (!widgetRef.current || !isReady) return;

      // Clear any existing timeout
      if (playTimeoutRef.current) {
        clearTimeout(playTimeoutRef.current);
      }

      // Seek to beginning and play
      widgetRef.current.seekTo(0);
      widgetRef.current.play();

      // Stop after specified duration
      playTimeoutRef.current = setTimeout(() => {
        if (widgetRef.current) {
          widgetRef.current.pause();
          widgetRef.current.seekTo(0);
        }
      }, durationInSeconds * 1000);
    },
    [isReady]
  );

  const stop = useCallback(() => {
    if (!widgetRef.current) return;

    if (playTimeoutRef.current) {
      clearTimeout(playTimeoutRef.current);
    }

    widgetRef.current.pause();
    widgetRef.current.seekTo(0);
    setIsPlaying(false);
  }, []);

  return {
    playForDuration,
    stop,
    isReady,
    isPlaying,
  };
};
