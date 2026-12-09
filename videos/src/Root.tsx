import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { REEL_FRAMES, Reel03 } from "./reel/Reel03";
import { PORTFOLIO_FRAMES, Portfolio03 } from "./portfolio/Portfolio03";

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
      {/* Portfólio da 03: momentos mais bonitos de cada site, sem texto (narração por cima) */}
      <Composition
        id="Portfolio03"
        component={Portfolio03}
        durationInFrames={PORTFOLIO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
