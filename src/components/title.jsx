export default function title(props) {
    const text1 = props.text1
    const text2 = props.text2
    const text3 = props.text3
    return (
        <div className='flex flex-col justify-center items-center  w-full'>
            <p className='text-{15px} '>{text1} </p>
            <p className='text-4xl  '>{text2}</p>
            <p className='text-{15px} text-center'>{text3} </p>
        </div>
    );
}