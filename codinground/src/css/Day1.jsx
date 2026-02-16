import './Day.css'
function Daily(){
    return(
        <div className="container">
            <div className="card">
            <h3>Card</h3>
            <p>
                This is some sample content. If text increases,card height should grow automatically
            </p>
            </div>
            <div className="card">
                <h3>Card Two</h3>
                <p>Shot content</p>
            </div>
            <div className="card">
                <h3>Card Three</h3>
                <p>
                    This card has longer Text to test min-height
                    and width responsiveness in css layout.
                </p>
            </div>
        </div>
    )

}

export default Daily