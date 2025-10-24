interface ImpactCardProps {
  title: string;
  value: string | number;
  description: string;
  color?: string;
}

export default function ImpactCard({
  title,
  value,
  description,
  color,
}: ImpactCardProps) {
  return (
    <div className={`p-4 rounded shadow-sm ${color ? color : "bg-white"}`}>
      <h3 className="font-bold text-lg">{title}</h3>
      <div className="text-2xl mt-2 font-semibold">{value}</div>
      <p className="text-sm mt-1">{description}</p>
    </div>
  );
}
