import { ArrowRight } from "lucide-react";

type PassButtonProps = {
  onClick?: () => void;
};

const PassButton = ({ onClick }: PassButtonProps) => {
  return (
    <div
      className="relative cursor-pointer"
      onClick={onClick}
      style={{
        width: "60px",
        height: "60px",
      }}
    >
      <div
        className="absolute rounded-full flex items-center justify-center"
        style={{
          width: "60px",
          height: "60px",
          backgroundColor: "#6366f1",
          top: "0px",
          left: "0px",
        }}
      >
        <ArrowRight size={24} color="white" strokeWidth={2} />
      </div>
    </div>
  );
};

export default PassButton;
