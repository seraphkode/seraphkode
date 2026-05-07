import { useEffect, useState } from "react";

export default function CounterCard({ target, description, suffix }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
        return;
      }
      setValue(current);
    }, 35);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="rounded-[1.6rem] border border-slate-200 bg-slate-50 p-5">
      <p className="text-3xl font-bold">
        {value}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}
