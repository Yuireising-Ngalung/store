export const reducer = (state, action) => {
    switch(action.type){
        case "ADD_TO_CART":
            console.log(action.payload.id);
            const existingProduct = state.cartItem.find((product) => product.id === action.payload.id)
            if(existingProduct){
                console.log("Already Added");
                state.exist = "Already Added"
                return state;
            }
            else{
               return{
                ...state,
                count: state.count + 1,
                cartItem: [...state.cartItem, action.payload.product]
               } 
            }

        default:{
            return state
        }

    }
}