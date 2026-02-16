import { useState } from "react";
import Button from "./liftingState/Button";
import Text from "./liftingState/Text"
function App(){
    const [message, setMessage] = useState("Hello")
    return(
        <>
        <Button setMessage={setMessage}/>
        <Text message={message}/>
        </>
    )
}

export default App