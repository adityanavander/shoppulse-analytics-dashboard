import React from "react";

function TopCustomers({data}){

const top=[...data].sort((a,b)=>b.monetary-a.monetary).slice(0,10)

return(

<div className="card">

<h3>Top Customers</h3>

<table>

<thead>
<tr>
<th>ID</th>
<th>Orders</th>
<th>Revenue</th>
</tr>
</thead>

<tbody>

{top.map((c,i)=>(

<tr key={i}>
<td>{c.customer_id}</td>
<td>{c.order_count}</td>
<td>₹{c.monetary}</td>
</tr>

))}

</tbody>

</table>

</div>

)

}

export default TopCustomers;