import React from "react";

function Insights({data}){

if(data.length===0) return null

const revenue=data.reduce((s,d)=>s+d.monetary,0)

const high=data.filter(d=>d.value_segment==="High")
.reduce((s,d)=>s+d.monetary,0)

const share=Math.round((high/revenue)*100)

return(

<div className="card">

<h3>AI Insights</h3>

<ul>

<li>High value customers generate <b>{share}%</b> of revenue</li>

<li>Customers inactive longer show higher churn risk</li>

<li>Retention campaigns for high value customers increase revenue</li>

</ul>

</div>

)

}

export default Insights;