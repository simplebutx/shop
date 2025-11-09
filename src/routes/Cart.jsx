import { Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { changeName, increase, addNum, addProduct} from "../store";


function Cart(){

    let dispatch = useDispatch()  // store.jsx에 요청하는 함수

return(
<div>
<Table>
  <thead>
    <tr>
      <th>#</th>
      <th>상품명</th>
      <th>수량</th>
      <th>변경하기</th>
    </tr>
  </thead>
<TableData></TableData>
</Table> 
</div>
    )
}


function TableData(){
    let dispatch = useDispatch()
    const cartData = useSelector((state) => state.cartData);

    return(
        cartData.map(function(a,i){
            return(
                        <tbody key={i}>
                        <tr>
                        <td>{cartData[i].id}</td>
                        <td>{cartData[i].name}</td>
                        <td>{cartData[i].count}</td>
                        <td><button onClick={()=>{
                            dispatch(addNum(cartData[i].id))
                        }}>+</button></td>
                        </tr>
                        </tbody>
                        
            )
        })
    )
}

export default Cart;