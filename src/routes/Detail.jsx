import { useParams } from "react-router-dom";
import { use, useState } from "react";
import data from '../data.jsx';
import { useEffect } from "react";
import { Nav, Tab } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { changeName, increase, addNum , addProduct} from "../store";

function Detail({shoes}) {

  let [show, setShow] = useState(true);
  let [tab, setTab] = useState(0);

  let {id} = useParams(); 
  let found = data.find(item=>item.id == id);  

  let dispatch = useDispatch()
  const cartData = useSelector((state) => state.cartData);

  return (
    <div className="container">
    <div className="row">
    <div className="col-md-6">
      <img src={found.img} width="100%" />
    </div>
    <div className="col-md-6">
      <h4 className="pt-5">{found.title}</h4>    
      <p>{found.content}</p>
      <p>{found.price}</p>
      <button className="btn btn-danger" onClick={()=>{dispatch(addProduct({id: found.id, name: found.title, count:0}));}}>주문하기</button> 
    </div>

  <Nav variant="tabs"  defaultActiveKey="link0">
    <Nav.Item>
      <Nav.Link eventKey="link0" onClick={()=>{setTab(0)}}>버튼0</Nav.Link>
    </Nav.Item>
    <Nav.Item>
      <Nav.Link eventKey="link1" onClick={()=>{setTab(1)}}>버튼1</Nav.Link>
    </Nav.Item>
    <Nav.Item>
      <Nav.Link eventKey="link2" onClick={()=>{setTab(2)}}>버튼2</Nav.Link>
    </Nav.Item>
    </Nav>
    <TabContent tab={tab}/>

  </div>
</div> 
  )
}

function TabContent({tab}){

  let [fade, setFade] = useState('')

  useEffect(()=>{
    setTimeout(()=>{ setFade('end') }, 100)
    
    return ()=>{
      setFade('')
    }
  }, [tab])    //tab이 변경될때마다 fade를 end로 바꿔치기

  return (<div className={'start ' + fade}>
    { [<div>내용0</div>, <div>내용1</div>, <div>내용2</div>][tab] }
  </div>)
}

export default Detail;