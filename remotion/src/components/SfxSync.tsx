import React from "react";
import { Audio, Sequence } from "remotion";

interface SfxSyncProps {
  src: string;
  startFrom?: number;
  volume?: number;
}

export const SfxSync: React.FC<SfxSyncProps> = ({ src, startFrom = 0, volume = 1 }) => {
  return (
    <Sequence from={startFrom}>
      <Audio src={src} volume={volume} />
    </Sequence>
  );
};
