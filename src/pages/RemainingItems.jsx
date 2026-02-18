import { useDispatch, useSelector } from "react-redux"
import { fetchItems, fetchRemovedItems } from "../actions"
import { useEffect } from "react"

const RemainingItems = () => {
    const dispatch = useDispatch()
    const items = useSelector((state)=> state.inventory)
    const removedItems = useSelector((state) => state.removedItems)

    const totalItems = items.reduce((acc, curr) => acc + curr.itemQuantity, 0)

    const totalRemovedItems = removedItems.reduce((acc, curr) => acc + curr.itemQuantity, 0)

    const totalRemainingItems = totalItems - totalRemovedItems

    useEffect(() => {
        dispatch(fetchItems())
    }, [])

    useEffect(() => {
        dispatch(fetchRemovedItems())
    }, [])

    return (
        <main>
        <h1>Remaining Items in Inventory</h1>

        <h3>Inventory Total: {totalRemainingItems}</h3>
        </main>
    )
}

export default RemainingItems