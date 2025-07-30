const TextInput = (props) => {
    return(
        <div className={`flex flex-col space-y-1 w-full ${props.className}`}>
            <label for = {props.label} 
                   className="font-semibold text-black">{props.label}</label>
            <input className="border border-gray-300 rounded placeholder-gray-300 p-2" 
                    id = {props.label} 
                    placeholder={props.placeholder}
                    value = {props.value}
                    onChange ={ (e) => {
                        props.setValue(e.target.value)
                    }}></input>
        </div>
    )
}
export default TextInput