import { CATEGORIES } from './categories.js';

function DisplayCategories({filterCategory, setFilterCategory}){

  return(
    <>
      <h2>
        Categories
      </h2>
      <div className="display-categories-container">
        {CATEGORIES.map((categoryChosed) =>(
          <button
            className="categories-btn"
            key={categoryChosed}
            onClick={()=> setFilterCategory(categoryChosed)}
            //disabled={filterCategory === categoryChosed}
          >
            {categoryChosed}
          </button>
        ))}
      </div>
    </>
  )
}

export default DisplayCategories