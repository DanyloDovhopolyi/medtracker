interface TitleProps {
    title: string
}

function Title({ title }: TitleProps) {
    return (
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{title}</h2>
    )
}

export default Title
