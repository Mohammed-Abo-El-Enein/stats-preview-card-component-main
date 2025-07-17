import React from 'react'

type Props = {
  src: string
  alt: string
  cn?:string
}

export default function Img({ src, alt , cn}: Props) {
  return( 
  <img className={cn} src={src} alt={alt} />
  )
}