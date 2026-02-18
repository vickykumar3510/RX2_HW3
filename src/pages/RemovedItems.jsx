import { useDispatch, useSelector } from "react-redux"
import { fetchRemovedItems } from "../actions"
import { useEffect } from "react"

const RemovedItems = () => {
    const dispatch = useDispatch()
    const removedItems = useSelector((state) => state.removedItems)

    const totalRemovedItems = removedItems.reduce((acc, curr) => acc + curr.itemQuantity, 0)

    useEffect(() => {
        dispatch(fetchRemovedItems())
    }, [])

    return (
        <main>
            <h1>Removed Items From Inventory</h1>
            <ul>
                {removedItems.map((r, index) => (
                    <li key={index}>{r.itemName}: {r.itemQuantity}</li>
                ))}
            </ul>

            <h3>Removed Items Total: {totalRemovedItems}</h3>
        </main>
    )
}

export default RemovedItems