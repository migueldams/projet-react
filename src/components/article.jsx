export default function article(props) {
    const titleArticle = props.titleArticle
    const bodyArticle = props.bodyArticle

    return (
        <div className='w-1/2 p-5 flex '>
            <div className='w-10 h-5 rounded-2xl bg-primary m-3'>
            </div>
            <div>
                <p className='text-2xl'>{titleArticle}</p>
                <p>{bodyArticle}</p>
            </div>
        </div>
    );
}