// Round avatar showing the first letter of a name.
import { initial } from '@/utils/athlete';

export function Avatar({ name, size = 40 }) {
  return (
    <span
      className="bg-lime/15 text-lime grid shrink-0 place-items-center rounded-full font-bold"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {initial(name)}
    </span>
  );
}
