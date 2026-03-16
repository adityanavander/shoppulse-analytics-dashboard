import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function RevenueBar({data}){

const revenue=["High","Medium","Low"].map(seg=>({
segment:seg,
revenue:data.filter(d=>d.value_segment===seg)
.reduce((s,d)=>s+d.monetary,0)
}))

return(
<div className="chart">

<h3>Revenue by Segment</h3>

<BarChart width={400} height={300} data={revenue}>
<XAxis dataKey="segment"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="revenue" fill="#6c5ce7"/>
</BarChart>

</div>
)

}

export default RevenueBar;