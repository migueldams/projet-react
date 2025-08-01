import { NavLink,Link } from "react-router-dom";


export default function navbar(props) {
    const logo = props.logo

    return (
        <div className='flex w-2/3 h-20 justify-between m6 items-center'>
            <div className='w-1/6  p-2'><img src={logo} alt="" className='w-{100px} h-{30px} object-cover' /></div>
            <div className='flex w-3/5 justify-around '>
                <NavLink to='/'>HOME</NavLink>
                <NavLink to='/Documentation'>LANDING</NavLink>
                <NavLink to='/started'>DEMO</NavLink>
                <Link to=''>COMPONENTS</Link>
                <Link to=''>DOCS</Link>
            </div>
            <div className='flex justify-around'>
                <button className='btn bg-base-300 h-8 rounded-4xl w-1/3'>X</button><button className='btn btn-primary h-8 rounded-4xl w-1/3'>+</button>
            </div>
        </div>

    );
}