"use client";
import YouTube, {
  YouTubeEvent,
  YouTubePlayer,
  YouTubeProps,
} from "react-youtube";
import { useSearchParams } from "next/navigation";
import { use, useRef, useState } from "react";
import { Button, Center, Flex } from "@mantine/core";

export default function Page({
  params,
}: {
  params: Promise<{ videoId: string }>;
}) {
  const player = useRef<YouTubePlayer>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const searchParams = useSearchParams();
  const { videoId } = use(params);
  const startParam = Number(searchParams.get("start"));

  const start = !isNaN(startParam) ? startParam : 0;

  const onReady: YouTubeProps["onReady"] = (event: YouTubeEvent) => {
    player.current = event.target;
  };

  const onPlay: YouTubeProps["onPlay"] = () => {
    setIsPlaying(true);
  };

  const onPause: YouTubeProps["onPause"] = () => {
    setIsPlaying(false);
  };

  const onPlayPause = async () => {
    if (player.current) {
      if (!isPlaying) {
        await player.current.playVideo();
        setIsPlaying(true);
      } else {
        await player.current.pauseVideo();
        setIsPlaying(false);
      }
    }
  };

  const onBack = async (timeInSeconds: number) => {
    if (player.current) {
      const time = await player.current.getCurrentTime();
      await player.current.seekTo(time - timeInSeconds, true);
    }
  };

  const onForward = async (timeInSeconds: number) => {
    if (player.current) {
      const time = await player.current.getCurrentTime();
      await player.current.seekTo(time + timeInSeconds, true);
    }
  };

  const onFullscreen = async () => {
    if (player.current) {
      const iFrame = await player.current.getIframe();
      await iFrame.requestFullscreen();
    }
  };

  const opts: YouTubeProps["opts"] = {
    height: "800px",
    width: "100%",
    playerVars: {
      controls: 0,
      rel: 0,
      start,
    },
  };

  // Now do it for 1 minute, 5 minutes and 30 minutes
  return (
    <Flex direction="column" gap="xl">
      <YouTube
        videoId={videoId}
        opts={opts}
        onReady={onReady}
        onPlay={onPlay}
        onPause={onPause}
      />
      <Center>
        <Flex gap="md" wrap="wrap">
          <Button onClick={() => onPlayPause()}>
            {isPlaying ? "Pause" : "Play"}
          </Button>
          <Button onClick={() => onBack(15)}>Back 15 seconds</Button>
          <Button onClick={() => onForward(15)}>Forward 15 seconds</Button>
          <Button onClick={() => onBack(60)}>Back 1 minute</Button>
          <Button onClick={() => onForward(60)}>Forward 1 minute</Button>
          <Button onClick={() => onBack(300)}>Back 5 minutes</Button>
          <Button onClick={() => onForward(300)}>Forward 5 minutes</Button>
          <Button onClick={() => onBack(1800)}>Back 30 minutes</Button>
          <Button onClick={() => onForward(1800)}>Forward 30 minutes</Button>
          <Button onClick={() => onFullscreen()}>Fullscreen</Button>
        </Flex>
      </Center>
    </Flex>
  );
}
