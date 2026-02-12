function SelectMenuBtn({ className,value, options, onSelect }) {

    return (
        <select
            className={(className || "") + " text-[30px] border border-blue-400 rounded-2xl p-3 bg-black "}
            value={value}
            onChange={(e) => onSelect(e.target.value)}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}
export default SelectMenuBtn;