import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#ff4d4d","#f1c40f","#2ecc71"]

function ChurnPie({data}){

const churn=[
{name:"High",value:data.filter(d=>d.churn_risk==="High").length},
{name:"Medium",value:data.filter(d=>d.churn_risk==="Medium").length},
{name:"Low",value:data.filter(d=>d.churn_risk==="Low").length}
]

return(
<div className="chart">

<h3>Churn Risk</h3>

<PieChart width={350} height={300}>
<Pie data={churn} dataKey="value" outerRadius={100}>
{churn.map((e,i)=>(<Cell key={i} fill={COLORS[i]}/>))}
</Pie>
<Tooltip/>
</PieChart>

</div>
)

}

export default ChurnPie;