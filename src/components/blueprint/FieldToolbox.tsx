export default function FieldToolbox() {
  return (
    <aside className="w-72 border-r p-4 bg-white">
      <h3 className="text-xs font-bold uppercase text-[#657b86] mb-4">
        Field Toolbox
      </h3>

      {["Text", "Date", "Signature", "Checkbox"].map((f) => (
        <div
          key={f}
          className="p-2 rounded-lg hover:bg-gray-100 cursor-pointer font-bold text-sm"
        >
          {f}
        </div>
      ))}
    </aside>
  );
}
