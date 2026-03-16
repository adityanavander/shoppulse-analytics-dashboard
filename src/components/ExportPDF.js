import React from "react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

function ExportPDF(){

const download=()=>{

html2canvas(document.body).then(canvas=>{

const img=canvas.toDataURL("image/png")

const pdf=new jsPDF("p","mm","a4")

const width=210
const height=(canvas.height*width)/canvas.width

pdf.addImage(img,"PNG",0,0,width,height)

pdf.save("ShopPulse_Dashboard.pdf")

})

}

return(

<button onClick={download}>
📄 Export Dashboard
</button>

)

}

export default ExportPDF