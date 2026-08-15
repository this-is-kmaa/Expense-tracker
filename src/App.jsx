import React, {useState} from 'react';
import Items from './Items.jsx';
import DisplayCategories from './DisplayCategories.jsx';
import GenerateResult from './GenerateResult.jsx';
import ItemsForm from './ItemsForm.jsx';

function App() {

  const [category, setCategory] = useState("");
  const [item, setItem] = useState("");
  const [cost, setCost] = useState("");
  const [itemList, setItemList] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");

  function addItem(){
    if(!item || !cost || !category) return;
    setItemList([...itemList, { id: Date.now(), name: item, cost: cost, category: category, date: new Date()}]);
    setItem("");
    setCost("");
    setCategory("");
  }

  const filteredItems = filterCategory
    ? itemList.filter((itemfiltered)=>itemfiltered.category === filterCategory)
    : [];

  return (
    <>
      <h1 className='main-heading'>Expense Tracker</h1>
      <DisplayCategories
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />

      {filterCategory && <Items itemList={filteredItems}/>}

      <ItemsForm
        item={item}
        setItem={setItem}
        cost={cost}
        setCost={setCost}
        onAddClick={addItem}
        category={category}
        setCategory={setCategory}
      />
      <Items
        itemList={itemList}
      />
      <GenerateResult 
        itemList={itemList}
      />
    </>
  )
}

export default App