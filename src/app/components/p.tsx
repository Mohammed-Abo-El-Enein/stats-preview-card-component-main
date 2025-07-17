import React from 'react'

type Props = {
  txt: string
  cn?: string
}

export default function P({ txt, cn }: Props) {
  return (
  <p className={` mb-[5px] ml-[40px] mr-[15px] text-whitePara  ${cn}`}>{txt}</p>

  )
}