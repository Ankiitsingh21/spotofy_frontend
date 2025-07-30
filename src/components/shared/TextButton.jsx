const TextButton = (props) => {
    return  (
        <div className=" text-semibold text-2xl text-gray-400 hover:text-white cursor-pointer">
           {props.Text}
        </div>
    )
}

export default TextButton