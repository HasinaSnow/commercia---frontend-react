interface props extends React.ComponentProps<'div'> {
    size?: number,
    percentValue?: number
    color?: string,
    colorFill?: string,
    width?: number
}

export function HorizontalBar({size, className, percentValue, color, colorFill, width, ...props} : props) {
    const targetWidth = {
        '--target-width': percentValue + '%'
    }
    return (
        <div {...props} style={{
            height: size + 'px',
            width: width + '%'
        }} className={`${className} ${color || 'bg-accent'} rounded-full overflow-hidden flex items-center w-full`}>
           <div style={{
                ...targetWidth,
                backgroundColor: colorFill,
                width: percentValue + '%',
                height: '100%',
                transition: 'width 0.5s ease',
                animation: 'fillBar 1.5s ease-out'
           }} className="rounded-full"></div>
        </div>
    )
}

