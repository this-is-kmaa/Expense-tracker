function ItemsForm({item, setItem, cost, setCost, onAddClick, category, setCategory}){

  return (
    <>
      <h2>Add Items</h2>
      <input
        className="item-name-input"
        type="text"
        value={item}
        placeholder="Name"
        onChange={(e)=> setItem(e.target.value)}
      />
      <input
        className="item-cost-input"
        type="number"
        value={cost}
        placeholder="Cost"
        onChange={(e)=> setCost(e.target.value)}
      />
      <select
        className="item-category-input"
        value={category}
        onChange={(e)=> setCategory(e.target.value)}
      >
        <option vlaue="">Select</option>
        <option value="Rent">Rent</option>
        <option value="Grocery">Grocery</option>
        <option value="Other">Other</option>
      </select>
      <button className="add-btn" onClick={onAddClick}>Add</button>
    </>
  )
}

export default ItemsForm