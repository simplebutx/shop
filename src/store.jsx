import { configureStore, createSlice } from '@reduxjs/toolkit'


let user = createSlice({
    name : 'user',
    initialState: {name:'kim', age:20},
    reducers : {
        changeName(state){              // changeName() 은 수정하는 함수 / state 에는 기존 값 
            state.name = 'park'          // object, array 직접 수정해도됨
        },
        increase(state, a){
          state.age += a.payload
        }
    }
})

export let {changeName, increase} = user.actions    // 만든함수 export


let cartData = createSlice({
    name: 'cartData',
    initialState: [
  {id : 0, name : 'White and Black', count : 0},
  {id : 2, name : 'Grey Yordan', count : 0}
        ], 
    reducers : {
      addNum(state, action){
        const id = action.payload;
        const item = state.find(item=>item.id === id);     // 파라미터와 동일한 id를 찾아라 / 그리고 그 count를 ++해라
        item.count ++
      },

      addProduct(state, action){
        state.push(action.payload);
      }
    }
})

export let {addNum, addProduct} = cartData.actions


export default configureStore({
  reducer: { 
    cartData : cartData.reducer,
    user : user.reducer
  }
}) 
