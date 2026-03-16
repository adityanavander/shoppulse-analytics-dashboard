export const loadCustomerData = async (setData) => {

  const res = await fetch("/customer_segments.csv")
  const text = await res.text()

  const rows = text.split("\n").slice(1)

  const parsed = rows.filter(r=>r.trim()!=="").map(row=>{
    const cols=row.split(",")

    return{
      customer_id:cols[0],
      recency_days:Number(cols[1]),
      order_count:Number(cols[2]),
      monetary:Number(cols[3]),
      value_segment:cols[4],
      churn_risk:cols[5]
    }
  })

  setData(parsed)

}