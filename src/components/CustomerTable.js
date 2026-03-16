import React,{useState} from "react"

function CustomerTable({data}){

const[search,setSearch]=useState("")

const filtered=data.filter(d=>
d.customer_id.toString().includes(search)
)

return(

<div className="card">

<h3>Customers</h3>

<input
placeholder="Search customer"
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{padding:"8px",marginBottom:"10px"}}
/>

<table>

<thead>

<tr>
<th>ID</th>
<th>Orders</th>
<th>Revenue</th>
<th>Segment</th>
</tr>

</thead>

<tbody>

{filtered.map((c,i)=>(

<tr key={i}>
<td>{c.customer_id}</td>
<td>{c.order_count}</td>
<td>₹{c.monetary}</td>
<td>{c.value_segment}</td>
</tr>

))}

</tbody>

</table>

</div>

)

}

export default CustomerTable