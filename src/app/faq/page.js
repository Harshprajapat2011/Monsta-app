"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { FaChevronRight, FaMinus, FaPlus } from 'react-icons/fa'

export default function faq() {
    let [faq1, setFaq1] = useState(false)
    let [faq2, setFaq2] = useState(false)
    let [faq3, setFaq3] = useState(false)
    let [faq4, setFaq4] = useState(false)
    let [faq5, setFaq5] = useState(false)
    let [faq6, setFaq6] = useState(false)
    return (
        <div>
            <div>
                <h1 className='text-[40px] font-extrabold font-serif text-center pt-6 pb-2'>Frequently Questions</h1>
            </div>

            <div className='border-b-2  max-w-full mx-auto flex justify-center items-center gap-2 text-xl py-2'>
                <Link href={"/"}> <p className='hover:text-orange-400 cursor-pointer text-[18px]'>Home</p></Link>
                <FaChevronRight className='hover:text-orange-200 cursor-pointer text-[18px]' />
                <p className='text-orange-400 cursor-pointer text-[18px]'> Frequently Questions</p>
            </div>

            <div className='max-w-[1000px] mx-auto my-20'>
                <div className={`my-2 ${faq1 ? 'border-orange-500 ' : ''}`}>
                    <div className={` flex justify-between bg-slate-200 items-center p-[10px] ${faq1 ? 'border-orange-300 text-orange-500' : ''}`}>
                        <h1>
                            Mauris congue euismod purus at semper. Morbi et vulputate massa?
                        </h1>
                        <button onClick={() => setFaq1(!faq1)}>{faq1 ? <FaMinus /> : <FaPlus />} </button>
                    </div>
                    {faq1 ?
                        <div className='border p-[10px]'>Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem</div>
                        :
                        ""
                    }
                </div>

                <div className='my-2'>
                    <div className={`border flex justify-between items-center p-[10px] ${faq2 ? 'border-orange-300 text-orange-500' : ''}`}>

                        <h1>
                            Mauris congue euismod purus at semper. Morbi et vulputate massa?
                        </h1>
                        <button onClick={() => setFaq2(!faq2)}>{faq2 ? <FaMinus /> : <FaPlus />} </button>
                    </div>
                    {faq2 ?
                        <div className='border p-[10px]'>Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem</div>
                        :
                        ""
                    }
                </div>

                <div className='my-2'>
                    <div className={`border flex justify-between items-center p-[10px] ${faq3 ? 'border-orange-300 text-orange-500' : ''}`}>

                        <h1>
                            Mauris congue euismod purus at semper. Morbi et vulputate massa?
                        </h1>
                        <button onClick={() => setFaq3(!faq3)}>{faq3 ? <FaMinus /> : <FaPlus />} </button>
                    </div>
                    {faq3 ?
                        <div className='border p-[10px]'>Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem</div>
                        :
                        ""
                    }
                </div>

                <div className='my-2'>
                    <div className={`border flex justify-between items-center p-[10px] ${faq4 ? 'border-orange-300 text-orange-500' : ''}`}>

                        <h1>
                            Mauris congue euismod purus at semper. Morbi et vulputate massa?
                        </h1>
                        <button onClick={() => setFaq4(!faq4)}>{faq4 ? <FaMinus /> : <FaPlus />} </button>
                    </div>
                    {faq4 ?
                        <div className='border p-[10px]'>Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem</div>
                        :
                        ""
                    }
                </div>
                <div className='my-2'>
                    <div className={`border flex justify-between items-center p-[10px] ${faq5 ? 'border-orange-300 text-orange-500' : ''}`}>

                        <h1>
                            Mauris congue euismod purus at semper. Morbi et vulputate massa?
                        </h1>
                        <button onClick={() => setFaq5(!faq5)}>{faq5 ? <FaMinus /> : <FaPlus />} </button>
                    </div>
                    {faq5 ?
                        <div className='border p-[10px]'>Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem</div>
                        :
                        ""
                    }
                </div>

                <div className='my-2'>
                    <div className={`border flex justify-between items-center p-[10px] ${faq6 ? 'border-orange-300 text-orange-500' : ''}`}>

                        <h1>
                            Mauris congue euismod purus at semper. Morbi et vulputate massa?
                        </h1>
                        <button onClick={() => setFaq6(!faq6)}>{faq6 ? <FaMinus /> : <FaPlus />} </button>
                    </div>
                    {faq6 ?
                        <div className='border p-[10px]'>Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem</div>
                        :
                        ""
                    }
                </div>
            </div>


        </div>
    )
}
