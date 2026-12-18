function Navbar(props){
    return(
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand" href="/">{props.title}</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="/navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="collapse navbar-collapse" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                    <div className="drawer-header">
                        <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                    </div>
                    <div className="navbar-collapse">
                        <ul className="nav navbar-nav me-auto">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="/">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/">{props.aboutText}</a>
                            </li>
                        </ul>
                        {/* <button type="button" class="btn btn-primary">Change Mode</button> */}
                    </div>
                </dialog>
            </div>
        </nav>
    </>)
}

export default Navbar