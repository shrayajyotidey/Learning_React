import Navbar from "./components/Navbar"
import TextForm from "./components/TextForm"

function YtApp() {
    return( <div>
        <Navbar title="TextUtils" aboutText="About Text"/>
        <div className="container my-3">
            <TextForm heading="Enter the text to analyze below" />
        </div>
    </div>)
}

export default YtApp