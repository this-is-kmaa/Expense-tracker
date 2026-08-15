import React, {useState} from 'react';
import { CATEGORIES } from './categories.js';
import {PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer} from 'recharts';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#8dd1e1'];

function GenerateResult({itemList}){
  // const [calTotal, setCalTotal] = useState(null);

  // function calculateSum(){
  //   const sum = itemList.reduce((acc, item) => acc + Number(item.cost), 0);
  //   setCalTotal(sum);
  // }

  const calTotal = itemList.reduce(
  (sum, item) => sum + Number(item.cost),
  0
);
//calTotal is not state—it's just a variable that's recalculated every time the component renders.
//because calTotal depends directly on itemList and rerenders

  const [showChart, setShowChart] = useState(false);
  const chartData = CATEGORIES.map((categoryNow) => {
    const total = itemList
    .filter((item) => item.category === categoryNow)
    .reduce((sum, it) => sum + Number(it.cost), 0);
    return { name: categoryNow, value: total };
  }).filter((entry) => entry.value > 0);


  function analyseItem(){
    setShowChart(true);
    //calculateSum();
  }

  return (
    <>
      <button onClick={() => analyseItem()}className="analyse-btn"
      >Analyse</button>

      {showChart && chartData.length === 0 && (
        <p>No Expenses yet, add some items.</p>
      )}

      {showChart && calTotal !==0 && <p>Total: ₹{calTotal}</p>}

      {showChart && chartData.length > 0 && (
        <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={(entry) => `${entry.name}: ₹${entry.value}`}
            >
            {chartData.map((_, index)=> (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      )}
    </>
  )
}

export default GenerateResult