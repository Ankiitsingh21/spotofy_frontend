import { Icon } from '@iconify-icon/react';
const TextIcon = (props) => {
    return (
        <div className='flex p-3 ml-10 py-2'>
           <div className='text-gray-400 text-2xl'>
                <Icon icon = {props.IconName}/>
           </div>
           <div className='text-gray-400 ml-4 text-semibold text-xl cursor-pointer hover:text-white'>
                {props.TextIcon}
           </div>
        </div>
    )
}
export default TextIcon