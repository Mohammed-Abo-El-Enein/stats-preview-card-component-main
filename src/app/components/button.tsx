import React from 'react'

type Props = {
  but: string
}

export default function Button({ but }: Props) {
  return (
    <button className='flex  bg-neutral-700 w-[300px] h-10 justify-center
     text-white cursor-pointer transition-all duration-500 
     rounded-[10px] border-none font-bold text-sm font-[Inter]
      hover:bg-lime-300 hover:text-neutral-900  flex-col gap-2.5 mb-2.5'>
      {but}
    </button>
  )
}