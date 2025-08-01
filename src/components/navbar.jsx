

export default function navbar(props) {
    const logo = props.logo

    return (
        <div className='flex w-2/3 h-20 justify-between m6 items-center'>
            <div className='w-1/6  p-2'><img src={logo} alt="" className='w-{100px} h-{30px} object-cover' /></div>
            <div className='flex w-3/5 justify-around '>
                <a className='text-primary' href="">HOME</a>
                <a className='' href="">LANDING</a>
                <a className='' href="">DEMO</a>
                <a className='' href="">COMPONENTS</a>
                <a className='' href="">DOCS</a>
            </div>
            <div className='flex justify-around'>
                <button className='btn bg-base-300 h-8 rounded-4xl w-1/3'>X</button><button className='btn btn-primary h-8 rounded-4xl w-1/3'>+</button>
            </div>
        </div>
    );
}