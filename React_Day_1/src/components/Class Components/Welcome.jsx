import { Component } from "react";

class Welcome extends Component
{
    constructor(){
        alert("This is Class Components")
    }
    render()
    {
        return (
            <><h1>
                This is Class Components</h1></>
        )
    }
}

export default Welcome;