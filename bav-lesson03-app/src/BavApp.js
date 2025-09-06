import React, { Component } from 'react';
import BavFuncComp from './components/BavFuncComp';
import BavClassComp from './components/BavClassComp';
import BavrRenderList from './components/BavrRenderList';
import BavListStudent from './components/BavListStudent';

class BavApp extends Component {
  constructor(props){
    super(props);
    this.state = {
            students: [
                { id: 1, name: "Nguyễn Văn A", age: 20, gender: "Nam", isActive: true },
                { id: 2, name: "Trần Thị B", age: 21, gender: "Nữ", isActive: true },
                { id: 3, name: "Lê Văn C", age: 22, gender: "Nam", isActive: false },
                { id: 4, name: "Phạm Thị D", age: 19, gender: "Nữ", isActive: true },
                { id: 5, name: "Hoàng Văn E", age: 23, gender: "Nam", isActive: false }
            ],
        }
  }
  render() {
    return (
      <div className='container border'>
        <h1>Bùi Anh Vuong</h1>
        <h2>Ôn tập: conponent / props / state / Render ListKey</h2>
        <hr/>
        <BavFuncComp />
        <hr/>
        <BavFuncComp fullName="bui anh vuong" address="FitNTU" email="anhvuong1774@gmail.com"></BavFuncComp>

        <BavClassComp />
        <BavClassComp name="bui anh vuong" age="21" phone = "0879779103" email="anhvuong1774@gmail.com"></BavClassComp>

        <hr/>
        <BavrRenderList />
        <hr/>
        <BavListStudent students = {this.state.students} />
      </div>
    );
  }
}

export default BavApp;