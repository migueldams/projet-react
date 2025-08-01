
export default function galerie(props) {
    const Galeries = props.Galeries
    console.log(Galeries.nom)

    return (
        <div className='text-base-300 border-2 rounded-xl w-1/3 flex flex-col items-center justify-center m-2'>
            <img className='w-1/4 mt-8' src={Galeries.Logo} alt="" />
            <p className='text-black text-3 flex mt-15 text-xl text-center m-5'>{Galeries.text} </p>
            <p className='text-primary mt-8'>{Galeries.nom} </p>
        </div>
    );

}