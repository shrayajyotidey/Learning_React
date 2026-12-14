import { useState } from "react"
function TextForm(props){
  const handleUpClick = ()=>{
    // console.log("Clciked up button")
    let newText = text.toUpperCase()
    setText(newText)
  }
  const handleOnCng = (event)=>{
    setText(event.target.value)
  }
  const [text, setText] = useState('Enter text here');
    return(
    <div>
      <h1> {props.heading} </h1>
      <div className="form-field mb-3">
      {/* <label for="myBox" className="form-label">This is my textarea</label> */}
      <textarea className="form-control" id="myBox" value={text} onChange={handleOnCng} rows="8"></textarea>
      </div>   
      <button className="btn btn-primary" onClick={handleUpClick} >Convert To Uppercase</button>
    </div>)
}

export default TextForm