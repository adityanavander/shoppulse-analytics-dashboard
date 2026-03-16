import React from "react"
import CountUp from "react-countup"

function KPIcards({data}){

const revenue=data.reduce((s,d)=>s+d.monetary,0)
const customers=data.length
const orders=data.reduce((s,d)=>s+d.order_count,0)

return(

<div className="kpis">

<div className="card">
<h3>Total Revenue</h3>
<p>₹<CountUp end={revenue} duration={2}/></p>
</div>

<div className="card">
<h3>Total Customers</h3>
<p><CountUp end={customers} duration={2}/></p>
</div>

<div className="card">
<h3>Total Orders</h3>
<p><CountUp end={orders} duration={2}/></p>
</div>

</div>

)

}

export default KPIcards