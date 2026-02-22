import { useState } from "react"



function Popup(){
  
  const [vis,setVis]=useState(false)
  const [arr,setArr]=useState([])
  const [text,setText]=useState("")
  const [checked,setChecked]=useState(false)
  const onclick= ()=>{setVis((prev)=>!prev)  }
  const onsum=(e)=>{

    e.preventDefault()
    console.log(arr)
     setArr((prev)=>[...prev,text]) 
    setVis(false)

    
    


 }
   const takeValue=()=>{
       
        
        return <>
        <form onSubmit={onsum} >

            <input type="text" value={text} onChange={(e)=>setText(e.target.value)}  />

            <button type="submit">submit</button>

        </form>
        </>


   }


 const remove=(e)=>{

    setChecked(e.target.checked)
    checked &&  setArr((prev)=>prev.filter((_,idx)=>idx !==i))




 }

return (
    <>
        <div className="pop-up">

            <div className="pop-up-btn">

                <button type="button" className="btn" onClick={onclick}>add </button>
                {vis && takeValue()}
             <div className="tasks">
                <ul>

                {arr.map((v, i) => (
  <li key={i}>
    {v}
    <input
      type="checkbox"
      onChange={() =>
        setArr((prev) => prev.filter((_, idx) => idx !== i))
      }
    />
  </li>
))}

                </ul>
               
                
             </div>


            </div>



        </div>
    
    
    
    
    </>

)


}

export default Popup