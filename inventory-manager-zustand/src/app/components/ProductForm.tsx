import { InfoIcon } from "lucide-react";
import Modal from "./Modal";
import { ChangeEvent, Dispatch } from "react";

interface IModal {
    isOpenModal: boolean
    setOpenModal: Dispatch<boolean>
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    createProduct: () => void
    error: string
}

const ProductForm = ({isOpenModal,setOpenModal,onChange,createProduct,error} : IModal) => {
    return (
        <div>
            {isOpenModal && 
                <Modal isOpen title="Agregar" onClose={() => setOpenModal(false)}>
                    <div className="mb-2">
                        <label className="block" htmlFor="">Producto</label>
                        <input type="text" name="name" onChange={onChange} className="p-2 border border-[#222] rounded-xl w-full" />
                    </div>
                    <div className="mb-2">
                        <label className="block" htmlFor="">Categoria</label>
                        <input type="text" name="category" onChange={onChange} className="p-2 border border-[#222] rounded-xl w-full" />
                    </div>
                    <div className="mb-2">
                        <label className="block" htmlFor="">Precio</label>
                        <input type="number" name="price" onChange={onChange} className="p-2 border border-[#222] rounded-xl w-full" />
                    </div>
                    <div className="mb-2">
                        <label className="block" htmlFor="">Stock</label>
                        <input type="number" name="stock" onChange={onChange} className="p-2 border border-[#222] rounded-xl w-full" />
                    </div>
                    {error && <p className="p-3 rounded-xl text-white justify-center text-center flex items-center bg-[#e23c3c]"><InfoIcon className="mr-2" />{error}</p>}
                    <div className="flex justify-end">
                        <button onClick={createProduct} className="bg-[#222] text-white rounded-md text-sm mt-3 p-2">
                        Crear producto
                    </button>
                    </div>
                </Modal>}
        </div>
    )
}

export default ProductForm;