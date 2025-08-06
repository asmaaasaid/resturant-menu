import { NavComponent } from "./components/NavComponent";
import Header from "./components/Header";
import Container from "react-bootstrap/esm/Container";
import MenuItems from "./components/MenuItems";
import { useState } from "react";
import { items } from "./menuData";
import './App.css'



function App() {
  const [menu, setMenu] = useState(items);
  const uniqeCategory = ['all',...new Set (items.map((i)=>i.category))];
  
  const filterByCategory = (categoryItem)=>{
    if(categoryItem === "all"){
      setMenu(items)
    }else{
      const newArr = items.filter((cat)=> cat.category === categoryItem);
      setMenu(newArr)
    }
  }

  const filterBySearch = (word)=>{
    if(word !== ""){
      const newArr = items.filter((searchWord)=> searchWord.title.includes(word));
      setMenu(newArr)
    }
  }
  return (
    <>
    <NavComponent searchFilter = {filterBySearch}/>
    <Container>
      <Header filterFunction = {filterByCategory} allUniqeCat={uniqeCategory}/>
      <MenuItems menuList={menu}/>
    </Container>
    </>
  
  );
}

export default App;
