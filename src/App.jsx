/* eslint-disable */
import { useState } from 'react';
import './App.css';

function App() {

  let [글제목, 글제목변경] = useState(['남자 코트 추천', '강남 우동 맛집', '파이썬 독학']);
  let [따봉, 따봉변경] = useState(0);
  let [modal, setModal] = useState(false);
  let [title, setTitle] = useState(0);
  let [입력값, 입력값변경 ] = useState('');
  

  [1, 2, 3].map(function(a){
    return '1234124'
  })

  return (
    <div className="App">
      <div className="black-nav">
        <h4 style={ {color : 'green', fontSize : '46px'} }
        >ReactBlog</h4> 
      </div>

      <button onClick={ ()=> {
        let copy = [...글제목];
        copy[0] = '여자 코트 추천';
        글제목변경(copy);
      }}>글수정</button>



      {
        글제목.map(function(a, i){
          return ( 
            <div className="list" key={i}>
              <h4 onClick={()=>{setModal(true); setTitle(i) }}>{ 글제목[i] }
                <span onClick={() => { 따봉변경(따봉+1) }}>  👍</span> {따봉} </h4>
        <p>2월 17일 발행</p>
        <button onClick={()=>{
          let copy = [...글제목];
          copy.splice(i, 1);
          글제목변경(copy)
        }}>삭제</button>
      </div>
          )
        })
      }

      
      <button onClick={()=> { setTitle(0) }}>글제목0</button>
      <button onClick={()=> { setTitle(1) }}>글제목1</button>
      <button onClick={()=> { setTitle(2) }}>글제목2</button>

      <input onChange={(e)=> 입력값변경(e.target.value)} />
      <button onClick={()=>{
        let copy = [...글제목];
        copy.unshift(입력값);
        글제목변경(copy)
        }}>글발행</button>
      {
        modal == true ? <Modal title={title} 글제목변경={글제목변경} color={'green'} 글제목={글제목}/> : null
      }
        
      

    </div>
  );
}

function Modal(props) {
  return (
    <div className='modal' style={{background : props.color}}>
      <h4>{ props.글제목[props.title] }</h4>
      <p>날짜</p>
      <p>상세내용</p>
    </div> 
  )
}

export default App; 