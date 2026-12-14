import { useState } from "react"
function TextForm(props){
  const handleUpClick = ()=>{
    // console.log("Clciked up button")
    let newText = text.toUpperCase()
    setText(newText)
  }
  const handleLoClick = ()=>{
    let newText = text.toLowerCase()
    setText(newText)
  }

  const handleClearClick = ()=>{
    let newText = ''
    setText(newText)
  }

  const handleCapEachWordClick = ()=>{
    let newText = text.split(" ").map((word)=>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ")
    setText(newText)
  }

  const handleOnCng = (event)=>{
    setText(event.target.value)
  }
  const [text, setText] = useState('Enter text here');
    const textWordLength = text.split(" ").length
    return(
      <>
    <div>
      <h1> {props.heading} </h1>
      <div className="form-field mb-3">
      {/* <label for="myBox" className="form-label">This is my textarea</label> */}
      <textarea className="form-control" id="myBox" value={text} onChange={handleOnCng} rows="8"></textarea>
      </div>   
      <button className="btn btn-primary mx-2" onClick={handleUpClick} >Convert To Uppercase</button>
      <button className="btn btn-primary mx-2" onClick={handleLoClick} >Convert To Uppercase</button>
      <button className="btn btn-primary mx-2" onClick={handleClearClick} >Clear</button>
      <button className="btn btn-primary mx-2" onClick={handleCapEachWordClick} >Capitalize Each Word</button>
    </div>
    <div className="container my-2">
      <h3>Your Text Summary</h3>
      <p>{textWordLength} Words and {text.length} characters</p>
      <p>{0.008 * textWordLength} Minitues Needed To Read The Text</p>
      <h3>Preview</h3>
      <p>{text}</p>
    </div>
    </>)
}

export default TextForm