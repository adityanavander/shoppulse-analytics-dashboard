import React from "react";

function Filters({ segment, setSegment, risk, setRisk }) {

  return(
    <div className="filters">

      <select onChange={(e)=>setSegment(e.target.value)}>
        <option value="">All Segments</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select onChange={(e)=>setRisk(e.target.value)}>
        <option value="">All Risk</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

    </div>
  )

}

export default Filters;