import { Gymnast } from "../types/gymnast";

export default function GymnastCard({
  gymnast,
  onClick,
}: {
  gymnast: Gymnast;
  onClick: () => void;
}) {
  return (
    <div
      className="border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition cursor-pointer p-4 text-center"
      onClick={onClick}
    >
      <h3 className="text-lg font-semibold text-gray-800">
        {gymnast.lastName}, {gymnast.firstName}
      </h3>
      <p className="text-sm text-gray-500">Level {gymnast.level}</p>
    </div>
  );
}
