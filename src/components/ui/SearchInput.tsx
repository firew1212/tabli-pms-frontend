type Props = {
  value: string;
  onChange: (
    value: string,
  ) => void;
};

export default function SearchInput({
  value,
  onChange,
}: Props) {

  return (

    <input
      type="text"
      placeholder="Search..."
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="
        mb-4
        w-full
        rounded-lg
        border
        border-slate-300
        px-3
        py-2
      "
    />

  );

}