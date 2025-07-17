import React from 'react'

type Props = {
  h2?: string
  h3?: string
  h4?: string
  cn?: string
  span?:string
  hs?:string
}

export default function H({h2, h3, h4, cn ,span,hs}: Props) {
  return (
    <div>
  <h2 className= {` ml-[50px] mr-[15px] text-[20px]  ${cn}`  }     >{h2}   <span className='text-[var(--Soft-violet-accent)]'>{span}</span> {hs}</h2>
  <h3 className={`   ml-[40px] mr-[15px] text-[20px]  ${cn}`}>{h3}</h3>

  </div>
  
)
}
//  return <></>