import { ArrowLeft } from 'lucide-react';
import PassButton from './PassButton';

type BackButtonProps = {
  onClick?: () => void;
};

const BackButton = ({ onClick }: BackButtonProps) => {
  return (
    <PassButton onClick={onClick}>
      <ArrowLeft size={20} />
    </PassButton>
  );
};

export default BackButton;
