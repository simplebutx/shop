import { createContext, use, useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {Button, Navbar, Container, Nav} from 'react-bootstrap'
import data from './data.jsx';
import Detail from './routes/Detail.jsx';
import {Routes, Route, Link, useNavigate, Outlet} from 'react-router-dom' 
import axios from 'axios';  
import Cart from './routes/Cart.jsx';

function App() {
  let [shoes, setShoes] = useState(data);

  let navigate = useNavigate();

  let [watchedItem, setWatchedItem] = useState([])

  useEffect(()=>{
    watchedItem = new Set(watchedItem);  // 중복제거
    watchedItem = Array.from(watchedItem);   // 중복제거
    localStorage.setItem('watched', JSON.stringify([watchedItem]))
  }, [watchedItem])


  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
        <Navbar.Brand href="#home">ShoeShop</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link onClick={()=>navigate('/')}>Home</Nav.Link>
          <Nav.Link onClick={()=>navigate('/cart')}>Cart</Nav.Link>
          <Nav.Link onClick={()=>navigate('/about')}>About</Nav.Link>
        </Nav>
        </Container>
      </Navbar>

    <Routes>
      <Route path="/" element={<><div className='main-bg'></div>   
        <div className="container">
        <div className="row">
          <Product shoes={shoes} watchedItem={watchedItem} setWatchedItem={setWatchedItem}></Product>
          <button onClick={()=>{
            axios.get('https://codingapple1.github.io/shop/data2.json')
            .then((moreData)=>{        
            let copy = [...shoes];
            copy.push(...moreData.data);
            setShoes(copy); }
          )
            .catch(()=>{console.log('실패')})

          }}>더보기</button>
        </div>
      </div></>} />

      <Route path="/detail/:id" element={<Detail shoes={shoes}/>} /> 
      <Route path="/cart" element={<Cart/>} />
      <Route path="/about" element={<About/>} />
      <Route path="*" element={<div>없는페이지임</div>} />      
    </Routes>
    </>
  )
}

function Product(props) {
  let navigate = useNavigate();

  return (
    props.shoes.map(function(a,i){
      return(
          <div className="col-md-4" key={props.shoes[i].id}>
            <img src={props.shoes[i].img} width="80%" 
            onClick={()=> {navigate('/detail/'+[i]);
            let copy = [...props.watchedItem];
            copy.push(props.shoes[i].title);
            props.setWatchedItem(copy);  }}/>
            <h4 onClick={()=>navigate('/detail/'+[i])} style={{cursor:'pointer'}}>{props.shoes[i].title}</h4>
            <p>{props.shoes[i].price} WON</p>
          </div>
      )
    })
  )
}

function About(){
  return(
    <div>
      <h4>회사정보</h4>
      <Outlet></Outlet>
    </div>
  )
}

export default App
