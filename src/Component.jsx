import { useState } from "react";

function Component(){
const [color,setColor] = useState("#FFFFFFF");

function manageColorPicker (e){
    setColor(e.target.value);
}


    return(<>
   <h1 className="my-heading">Color Picker App</h1>
   
    <div className="color-picker-container">
        
 <div>
    <h2>Color Picker</h2>
  <div style={{backgroundColor : color}}></div>
  <p> <b>Selected Color</b> : {color}</p>
 </div>


<div>
   <label><b>Select a Color </b>: 
   <input type="color" value={color} onChange={manageColorPicker}/>
</label>

</div>
</div>
</>
    );
}

export default Component