const InputGroup = ({ text, value, onChange, type }: { text: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type: string }) => {
    return (
        <div className="">
            <label className="block font-bold mb-1" htmlFor={text}>{text}</label>
            <input id={text} className="border border-[#a8a8a8] w-full rounded-xl p-2 outline" type={type} value={value} onChange={onChange} />
        </div>
    )
}

export default InputGroup;