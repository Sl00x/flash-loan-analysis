import { getColorFromPercentage } from "@/utils/color";

interface Props {
  score: number;
}

export const ScoreProgressBar = (props: Props) => {
  return (
    <div className="relative bg-black/5 rounded-full w-full h-[3px]">
      <span
        className="absolute top-0 left-0 rounded-full  h-full"
        style={{
          width: `${(props.score / 6) * 100}%`,
          backgroundColor: getColorFromPercentage((props.score / 6) * 100),
        }}
      />
    </div>
  );
};
