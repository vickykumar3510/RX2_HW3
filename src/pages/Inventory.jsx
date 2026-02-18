import { useSelector, useDispatch } from "react-redux"
import { fetchItems } from "../actions"
import { useEffect } from "react"

const Inventory = () => {
    const dispatch = useDispatch()
    const items = useSelector((state) => state.inventory)
    
    const totalItems = items.reduce((acc, curr) => acc + curr.itemQuantity, 0)

    useEffect(() => {
        dispatch(fetchItems())
    }, [])


    return (
        <main>
            <h1>Inventory Items</h1>
            <ul>
                {items.map((i, index) => (
                    <li key={index}>{i.itemName}: {i.itemQuantity}</li>
                ))}
            </ul>

            <h3>Total Inventory Items: {totalItems}</h3>
        </main>
    )
}

export default Inventory