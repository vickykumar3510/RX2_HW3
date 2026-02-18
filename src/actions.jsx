
export const addItem = (entry) => async (dispatch) => {
    
    try {
        const response = await fetch('https://inventory-storage-app-backend-student-neog.replit.app/add-to-store', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                itemName: entry.name,
                itemQuantity: Number(entry.quantity),
                entryType: entry.entryType
                
            })
        })

        const data = await response.json()
        if(data.success === true){
            dispatch({ type: 'ADD_ENTRY_TYPE', payload: data.data})
        }

    }catch(error){
        console.error('Error adding new item', error)
    }

}

export const addRemovedItem = (entry) => async (dispatch) => {
    
    try {
        const response = await fetch('https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                itemName: entry.name,
                itemQuantity: Number(entry.quantity),
                entryType: entry.entryType
            })
        })
        const data = await response.json()
        if(data.success === true){
            dispatch({ type: 'ADD_ENTRY_TYPE', payload: data.data})
        }

    }catch(error){
        console.error('Error adding removed item', error)
    }

}

export const fetchItems = () => async (dispatch) => {
    try {
        const response = await fetch('https://inventory-storage-app-backend-student-neog.replit.app/storage-items')
        const data = await response.json()
        if(data){
            dispatch({ type: 'FETCH_INVENTORY', payload: data })
        }

    }catch(error){
        console.error('Error while fetching items', error)
    }
}

export const fetchRemovedItems = () => async (dispatch) => {
    try {
        const response = await fetch('https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store')
        const data = await response.json()
        if(data){
            dispatch({ type: 'FETCH_REMOVED_ITEMS', payload: data })
        }

    }catch(error){
        console.error('Error while fetching removed items', error)
    }
}