import { useState } from "react"

function Input(){

    // const heading = ""
    
    // if(heading){
    //     console.log(heading)
    // }else{
    //     console.log("Hello React")
    // }

    const [heading,setHeading] = useState("Baby")

    return <div>
        <h1>{heading}</h1>
        <input onChange={(e)=>{
            setHeading(e.target.value)
            console.log(heading,"heading variable data")
        }}></input>
            </div>
    // return <div>
    //     {/* <h1>{heading}</h1> */}
    //     {/* <h1>{heading ? heading : "Welcome to react"}</h1> */}
    //     <input
    //     onChange={(e)=>
    //                 setHeading(e.target.value);
    //     {console.log(heading,"heading variable data")}}/>
    //     {/* <input type="submit" value="Submit"/>
    // </div>}


}

export default Input