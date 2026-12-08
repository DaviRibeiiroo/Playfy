import { RiPlayFill } from 'react-icons/ri';
import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0">
      <span className="w-8 h-8 rounded-[10px] bg-accent text-bg flex items-center justify-center">
        <RiPlayFill size={20} />
      </span>
      <span className="font-display font-bold text-[22px] text-ink">playfy</span>
    </Link>
  );
}