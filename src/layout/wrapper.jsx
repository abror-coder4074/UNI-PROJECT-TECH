import { useEffect } from "react"

const Wrapper = ({children}) => {

    useEffect(() => {
        window.scroll(0, 0)
    }, [window.location.href])

    return (
        <div className="max-w-[1280px] mx-auto">
            {children}
        </div>
    )
}

export default Wrapper