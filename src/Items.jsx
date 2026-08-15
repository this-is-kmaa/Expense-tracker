function formatDate(date) {
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'long' }); // "August"
  const year = date.getFullYear();

  const suffix =
    day % 10 === 1 && day !== 11 ? "st" :
    day % 10 === 2 && day !== 12 ? "nd" :
    day % 10 === 3 && day !== 13 ? "rd" : "th";

  return `${day}${suffix} ${month} ${year}`;
}

function Items({itemList}){

  return(
    <div className="items-list-container">
      <ul>
        {itemList.map((item) => (
          <li className="items-list" key={item.id}>
            <span className="list-span-element">{item.name}</span>
            <span className="list-span-element">₹{item.cost}</span>
            <span className="list-span-element">{item.category}</span>
            <span className="list-span-element">{formatDate(item.date)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Items