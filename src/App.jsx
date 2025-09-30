///브렌치 새로 생성하기. 그리고 [FEAT]: 2주차 진도 등등 이렇게 입력해서 푸시하기



/* eslint-disable */
import { useState } from 'react';
import './App.css';

function App() {

  let [글제목, setMan] = useState(['남자 코트 추천', '강남 우동 맛집', '파이썬 독학']);
  let [span, setSpan] = useState(0);

  ///function 함수() {
    ///setSpan(span + 1) ;
  ///}
///<h4>{ 글제목[0] }<span onClick={ ()=> { 함수() }}> 👍</span> {span} </h4>

  return (
    <div className="App">
      <div className="black-nav">
        <h4 style={ {color : 'green', fontSize : '46px'} }
        >ReactBlog</h4> 
      </div>
      <div className="list">
        <h4>{ 글제목[0] }<span onClick={ ()=> { setSpan(span+1) }}>  👍</span> {span} </h4>

        <p>2월 17일 발행</p>
      </div>
      <div className="list">
        <h4>{ 글제목[1]} </h4>
        <p>2월 17일 발행</p>
      </div>
      <div className="list">
        <h4>{ 글제목[2] } </h4>
        <p>2월 17일 발행</p>
      </div>
    </div>
  );
}

export default App;