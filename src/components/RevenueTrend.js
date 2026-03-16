import React from "react"
import {LineChart,Line,XAxis,YAxis,Tooltip} from "recharts"

function RevenueTrend({data}){

const trend=data.map(d=>({
day:d.recency_days,
revenue:d.monetary
}))

return(

<div className="chart">

<h3>Revenue Trend</h3>

<LineChart width={400} height={300} data={trend}>
<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>
<Line type="monotone" dataKey="revenue" stroke="#38bdf8"/>
</LineChart>

</div>

)

}

export default RevenueTrend