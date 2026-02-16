function Button({setMessage}){
    return(
        <button onClick={()=>setMessage("Hi Manoj")}>
            Change Text
        </button>
    )
}

export default Button