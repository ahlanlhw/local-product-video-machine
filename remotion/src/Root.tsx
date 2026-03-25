import React from "react";
import { Composition } from "remotion";
import { ProductDemoLandscape } from "./compositions/ProductDemoLandscape";
import { ProductDemoVertical } from "./compositions/ProductDemoVertical";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="ProductDemoLandscape"
        component={ProductDemoLandscape}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ProductDemoVertical"
        component={ProductDemoVertical}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
