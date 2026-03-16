import React from "react"

function Sidebar({data}){

const customers = data ? data.length : 0

const revenue = data
? data.reduce((s,d)=>s+d.monetary,0)
: 0

return(

<div className="sidebar">

<h2>ShopPulse</h2>

<ul>

<li>📊 Dashboard</li>
<li>👥 Customers</li>
<li>📈 Analytics</li>
<li>⚙ Settings</li>

</ul>

<div style={{marginTop:"40px",fontSize:"14px"}}>

<h4 style={{color:"#94a3b8"}}>Quick Stats</h4>

<p>👥 Customers: {customers}</p>
<p>💰 Revenue: ₹{revenue}</p>

</div>

<div style={{marginTop:"30px",fontSize:"13px",color:"#94a3b8"}}>

<h4>Logged in</h4>
<p>Aditya Kumar</p>
<p>Admin</p>

</div>

</div>

)

}

export default Sidebar