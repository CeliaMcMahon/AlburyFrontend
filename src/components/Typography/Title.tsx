import {   ReactNode } from "react"



/**
 *  Wraps text in the standard css for a title as per Albury guidlines
 * @param param0 children
 */
export function  Title({children}:{children:ReactNode}){

    return (
    <div className="text-2xl font-bold text-black">
        {children}
    </div>
    )

}

export default Title