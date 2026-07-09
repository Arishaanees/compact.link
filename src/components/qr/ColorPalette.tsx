const colors = [
  "#6366f1",
  "#ec4899",
  "#8b5cf6",
  "#06b6d4",
  "#22c55e",
  "#facc15",
  "#f97316",
  "#ef4444",
];

const ColorPalette = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 space-y-3 w-20">

      {colors.map((color, index) => (
        <div
          key={index}
          className="w-10 h-10 rounded-full mx-auto"
          style={{ backgroundColor: color }}
        />
      ))}

    </div>
  );
};

export default ColorPalette;