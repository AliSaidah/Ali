import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { REEL_FRAMES, Reel03 } from "./reel/Reel03";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      {/* Reels da 03: "Como funciona" com prévias (cópias com nomes trocados) */}
      <Composition
        id="Reel03ComoFunciona"
        component={Reel03}
        durationInFrames={REEL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ guides: false }}
      />
    </>
  );
};
