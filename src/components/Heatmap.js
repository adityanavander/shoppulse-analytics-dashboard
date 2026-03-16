import React from "react"

function Heatmap({data}){

const segments=["High","Medium","Low"]

return(

<div className="card">

<h3>Customer Segmentation</h3>

<div style={{display:"flex",gap:"10px"}}>

{segments.map(seg=>{

const count=data.filter(d=>d.value_segment===seg).length

return(

<div key={seg}
style={{
background:"#334155",
padding:"20px",
borderRadius:"8px",
flex:1,
textAlign:"center"
}}>

<h4>{seg}</h4>
<p>{count} customers</p>

</div>

)

})}

</div>

</div>

)

}

export default Heatmap