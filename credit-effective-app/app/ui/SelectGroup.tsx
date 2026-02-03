import { Dispatch } from "react"

interface ISelect {
    id: number,
    value: string
}

const SelectGroup = ({plazo, setPlazo,options} : {options: ISelect[],plazo: number, setPlazo: Dispatch<number>}) => {

    return (
        <div>
            <label className="block font-bold mb-1">Plazo (meses)</label>
            <select
                value={plazo}
                onChange={(e) => setPlazo(Number(e.target.value))}
                className="border border-[#a8a8a8] w-full rounded-xl p-2 outline"
            >
                {options.map((item: ISelect) => (
                    <option key={item.id} value={item.id}>{item.value}</option>
                ))}
            </select>
        </div>
    )
}

export default SelectGroup;