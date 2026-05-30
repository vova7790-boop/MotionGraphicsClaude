import "./index.css";
import { Composition } from "remotion";
import { MotoScene } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MotoSubscribe"
        component={MotoScene}
        durationInFrames={210}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
