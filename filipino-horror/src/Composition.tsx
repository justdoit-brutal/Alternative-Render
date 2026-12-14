import { Composition } from "remotion";
import { ProvincialWindowScene } from "./scenes/ProvincialWindowScene";

export const MyComposition = () => {
  return (
    <Composition
      id="ProvincialWindow"
      component={ProvincialWindowScene}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
