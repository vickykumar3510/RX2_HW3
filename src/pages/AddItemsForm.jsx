import { useState } from "react"
import { useDispatch } from "react-redux"
import { addItem, addRemovedItem } from "../actions"

const AddItemsForm = () => {
    const dispatch = useDispatch()
    const [name, setName] = useState('')
    const [quantity, setQuantity] = useState('')
    const [entryType, setEntryType] = useState('Add to storage')

    const handleSubmitBtn = (e) => {
        e.preventDefault()

        if(entryType === 'Add to storage'){
            dispatch(
                addItem( { name, quantity: parseFloat(quantity), entryType })
            )
        } else {
            dispatch(
                addRemovedItem( { name, quantity: parseFloat(quantity), entryType})
            )
        }
        setName('')
        setQuantity('')
        setEntryType('Add to storage')
    }


    return (
        <main>
            <h1>Inventory Admin App</h1>
            <form>
            <label htmlFor="name">Item Name:</label><br />
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)}/><br /><br />

            <label htmlFor="quantity">Item Quantity:</label><br />
            <input type="number" id="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)}/><br /><br />

            <label htmlFor="entryType">Entry Type:</label><br />
            <select id="entryType" value={entryType} onChange={(e) => setEntryType(e.target.value)}>
                <option value="Add to storage">Add to Storage</option>
                <option value="Remove from storage">Remove from Storage</option>
            </select><br /><br />
            <button onClick={handleSubmitBtn}>Add Item Data</button>
            </form>
        </main>
    )
}

export default AddItemsForm