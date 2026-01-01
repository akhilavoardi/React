import { useState } from "react"
function SearchInfo() {

    const [h1, newHeading] = useState("Practice Well")
    const [myHeading, setHeading] = useState('')

    function submit(e) {
        e.preventDefault()
        newHeading(myHeading)
    }

    function getValue(e) {
        console.log(e.target.value, 'Input')
        setHeading(e.target.value)
    }
    return <div>

        <div>
            <form onSubmit={submit}>
                <input type="Submit" onChange={getValue} />
                <button type="submit">New Heading</button>
            </form>
        </div>
        <h1>{h1}</h1>
        <h2>Today's Topic is React Components</h2>
        <p>Today I am sick and unable to the class so I am listening the class from home through online....</p>
        <a href="https://www.google.com">Google</a>
        <b>SAD</b>
        <SearchInfo />
    </div>
}

export default SearchInfo