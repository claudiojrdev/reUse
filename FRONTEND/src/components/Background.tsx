import leaf from '@/assets/leaf.svg'


export default function Background () {
    return (
        <div className='-z-2'>
            <img src={leaf} alt="Leaf" className='absolute top-3 -left-90 md:-left-50 lg:-left-20 rotate-50 scale-x-[-1] h-70 blur-xs'/>
            <img src={leaf} alt="Leaf" className='absolute top-130 -left-70 md:-left-40 lg:-left-20 rotate-0 scale-x-[-1] h-60 blur-xs' />
            <img src={leaf} alt="Leaf" className='absolute top-3  -right-90 md:-right-40 lg:-right-20 -rotate-50 h-70 blur-xs' />
            <img src={leaf} alt="Leaf" className='absolute top-130 -right-70 md:-right-40 lg:-right-20 rotate-0 h-60 blur-xs' />
        </div>
    )
}