const initialState = {
    inventory:[],
    removedItems:[]
}

const inventoryReducer = (state = initialState, action) => {
    switch(action.type){
        case 'FETCH_INVENTORY' : {
            return {
                ...state, inventory: action.payload
            }
        }
        case 'FETCH_REMOVED_ITEMS' : {
            return {
                ...state,  removedItems: action.payload
            }
        }
        case 'ADD_ENTRY_TYPE' : 
        if(action.payload.entryType === "Add to storage"){
            return {
                ...state, inventory:[...state.inventory, action.payload]
            } 
        } else {
            return {
                ...state, removedItems: [...state.removedItems, action.payload]
            }
        }
        default:
            return state
    }

}

export default inventoryReducer