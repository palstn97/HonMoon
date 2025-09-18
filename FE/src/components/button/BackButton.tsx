import { ArrowLeft } from "lucide-react";

type BackButtonProps = {
  onClick?: () => void;
};

const BackButton = ({ onClick }: BackButtonProps) => {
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
          backgroundColor: "#475569",
          top: "0px",
          left: "0px",
        }}
      >
        <ArrowLeft size={24} color="white" strokeWidth={2} />
      </div>
    </div>
  );
};

export default BackButton;
