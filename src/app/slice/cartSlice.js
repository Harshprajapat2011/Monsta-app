// const { createSlice } = require("@reduxjs/toolkit");
import { createSlice } from "@reduxjs/toolkit";



 export let cartSlice=createSlice({
    name:"cartData",
    initialState:{
        cart:[],
        imagePath:''
    },
        reducers:{
        cartDataList:function(state,data){
            state.cart=data.payload.cartData
            state.imagePath=data.payload.imagePath

        },
         updateQty(state, data) {
      const { productId, type } = data.payload;
      const item = state.cart.find(v => v.product._id === productId);
      if (item) {
        if (type === 'inc') {
          item.qty += 1;
        } else if (type === 'dec' && item.qty > 1) {
          item.qty -= 1;
        }
      }
    }
        
}
})

export const { cartDataList,updateQty} = cartSlice.actions
export default cartSlice.reducer
//     reducers:{
//         addToCart:function(state,reqData){
//             state.cart.push({})

//         },
//         changeQty:function(state,reqData){
//             state.cart=null
//     },
//       deleteQty:function(state,reqData){
//             state.cart=null
//     }
// }
// })

// export const { caddToCart, changeQty,deleteQty } = cartSlice.actions
// export default cartSlice.reducer