import {   ReactNode } from "react"



/**
 *  Wraps text in the standard css for standard text as per Albury guidlines
 * @param param0 children
 */
export function  Text({children}:{children:ReactNode}){

    return (
    <div className="text-normal font-normal text-black">
        {children}
    </div>
    )

}

export default Text