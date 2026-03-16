import React from "react";
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip } from "recharts";

function RFMScatter({data}){

return(

<div className="chart">

<h3>RFM Distribution</h3>

<ScatterChart width={400} height={300}>
<XAxis dataKey="recency_days"/>
<YAxis dataKey="monetary"/>
<Tooltip/>
<Scatter data={data} fill="#00cec9"/>
</ScatterChart>

</div>

)

}

export default RFMScatter;