'use client'
import React, { useEffect, useState } from 'react'
import { FaHeart, FaSearch, FaShoppingCart } from "react-icons/fa";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { BsBlockquoteLeft } from "react-icons/bs";
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { logOut } from '../slice/loginSlice';
import axios from 'axios';
import { cartDataList } from '../slice/cartSlice';
import { toast, ToastContainer } from 'react-toastify';

export default function Header() {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  let userData = useSelector((store) => store.loginStore.user)
  let cartData = useSelector((store) => store.cartStore.cart)
  let imagePath = useSelector((store) => store.cartStore.imagePath)
  let token = useSelector((store) => store.loginStore.token)
  let dispetch = useDispatch()

  let [scroll, setScroll] = useState(false)
  let [cartblock, setCartblock] = useState(false)
  let [nav, setNav] = useState(false)
  let [navfaq, setNavfaq] = useState(false)
  let [sofa, setSofa] = useState(false)
  let [pages, setPages] = useState(false)
  let apiBaseUrl = process.env.NEXT_PUBLIC_API_BASEURL

  let getCartData = () => {
    axios.post(`${apiBaseUrl}/cart/show-cart`, {},
      {
        headers: {
          Authorization: `Bearer ${token}`,

        }
      }
    )
      .then((res) => res.data)
      .then((finalRes) => {
         
        dispetch(cartDataList({ cartData: finalRes.data, imagePath: finalRes.staticPath }))
        console.log(finalRes.data)
       
      })
  }
  useEffect(() => {
    if (token) {
      getCartData()
      toast.success("Add To Cart Successfully!");
    }
    else{
      dispetch(cartDataList({ cartData:[], imagePath:'' }))
    }
  }, [token])
  return (
    <div>
      
      {/* ////moblie navbar */}
      {
        nav ?
          <div className='w-[300px] h-screen  fixed left-0 border bg-white z-30 overflow-y-scroll '>
            <div className='border '><RxCross1 className='text-[20px] cursor-pointer absolute right-0  ' onClick={() => setNav(false)} />

            </div>
            <div className='pt-9 text-[14px] text-center'>
              <h1 className='py-2'>Contact us 24/7 : +91-9781234560</h1>
              <h1> furniture@gmail.com</h1>

            </div>
            <div className='max-w-[280px] mx-auto'>
              <ul className=''>
                <li className='border-b-2 py-3 flex items-center justify-between px-5'>Home Us </li>
                <li className='border-b-2 py-3 flex items-center justify-between px-5' onClick={() => setNavfaq(!navfaq)}>Living{navfaq ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
                </li>
                {navfaq ?
                  <ul className='max-w-[260px] mx-auto'>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Living<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Living<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Living<MdKeyboardArrowDown /></li>
                  </ul>
                  : ""

                }

                <li className='border-b-2 py-3 flex items-center justify-between px-5' onClick={() => setSofa(!sofa)}>Sofa{sofa ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}</li>
                {sofa ?
                  <ul className='max-w-[260px] mx-auto'>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Sofa Cum Bed<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Sofa Sets<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Swing Jhula<MdKeyboardArrowDown /></li>
                  </ul>
                  : ""

                }
                <li className='border-b-2 py-3 flex items-center justify-between px-5' onClick={() => setPages(!pages)}>Pages{pages ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}</li>
                {pages ?
                  <ul className='max-w-[260px] mx-auto'>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>About us<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Cart<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Checkout<MdKeyboardArrowDown /></li>
                    <li className='border-b-2 py-3 flex items-center justify-between px-7'>Frequently Asked Question<MdKeyboardArrowDown /></li>
                  </ul>
                  : ""

                }
                <li className='border-b-2 py-3 flex items-center justify-between px-5'>Login/Register</li>


              </ul>
            </div>

          </div>
          : ""
      }

      {/* ///cartblock  */}
      {cartblock ?
        <div className='w-[300px] h-screen overflow-y-scroll fixed right-0 border bg-white z-30 transition-all duration-500'>
          <div className='flex justify-between p-3'>
            <h1 className='text-[#c09578] font-semibold text-[20px]'>SHOPPING CART</h1>
            <div><RxCross1 className='text-[20px] cursor-pointer' onClick={() => setCartblock(false)} />

            </div>
          </div>
          {
            cartData.length === 0 ? (
              <div>
              <img src='https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/my-Order.jpg'/>
              <div className='p-5 text-[#c09578]'>Your Shopping Cart is Empty</div>
              </div>
            ) : (
              cartData.map((v, i) => (
                <div className='flex bg-white gap-3 w-full' key={i}>
                  <figure className='w-[30%] h-[80px]'>
                    <img
                      src={imagePath+v.product.productImage}
                      alt=""
                      className='w-full h-full object-cover'
                    />
                  </figure>
                  <div className='min-w-[50%] border'>
                    <h1>{v.product.productName}</h1>
                    <p>QTY: {v.qty}</p>
                    <p>Rs: {v.product.productSalesPrice}</p>
                  </div>
                  <div>
                    <RxCross1 className='cursor-pointer' />
                  </div>
                </div>
              ))
            )
          }

        </div>
        :
        ""

      }

      {/* /// header  */}
      <div className='border w-[100%] '>
        <ToastContainer />

        <div className='max-w-[1120px] mx-auto md:flex justify-between text-[12px] p-[10px] hidden'>
          <h1 className=''>Contact us 24/7 : +91-9781234560 / furniture@gmail.com</h1>
          {hasMounted && (
            userData ?
              <h1 className='cursor-pointer hover:text-[#c09578]' onClick={() => dispetch(logOut())}>LogOut</h1> :
              <h1 className='cursor-pointer hover:text-[#c09578]'>
                <Link href="/login-register"> Login / Register </Link>
              </h1>
          )}
        </div>
      </div>

      <div className='border w-[100%] '>
        <div className='max-w-[1120px] mx-auto grid grid-cols-2 p-[10px] '>
          <div className=''>
            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png" alt="" className='w-[50%] sm:w-[30%]' />
          </div>
          <div className='flex  items-center justify-end gap-4'>
            <div>
              <form action="" className='md:flex border items-center p-[10px] hidden'>
                <input type="search" placeholder='Search Product...' className='text-[12px] ' /><FaSearch />
              </form>
            </div>
            <div className='border p-[10px]'><Link href={'/whislist'}><FaHeart className="hover:text-[#c09578] " /></Link></div>

            <div className='flex items-center gap-1 border p-[7px_20px] relative' onClick={() => setCartblock(!cartblock)}>
              <div className='bg-[#c09578] rounded-2xl p-[0px_6px] absolute left-[-10px] z-10 text-[white] animate-bounce' >{cartData.length}</div>
              <FaShoppingCart className="hover:text-[#c09578] " />
              {/* <div className='border-1 h-[20px] mx-2'></div> */}
              <div className="hover:text-[#c09578] md:flex items-center border-black border-s-2 px-1 hidden"> Rs.0.00 <MdKeyboardArrowDown /></div>



            </div>
            <div className='border p-[10px] lg:hidden'>
              <BsBlockquoteLeft className='' onClick={() => setNav(true)} />
            </div>
          </div>

        </div>
      </div>
      <div className='border '>
        <div className='max-w-[750px]  mx-auto text-[14px]  p-[10px] md:flex items-center hidden '>
          <div className={`w-[150px] border me-7 ${scroll ? "opacity-100" : "opacity-0 "}`}><img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png" alt="" className='w-[100%]' /></div>
          <ul className='flex gap-7 cursor-pointer'>
            <li className='text-[#c09578] font-bold'>HOME</li>
            <li className='flex  relative items-center font-bold group'>LIVING <MdKeyboardArrowDown />
              <div className='border min-w-[550px] bg-white p-3 grid grid-cols-3 gap-3 absolute top-5 z-20     right-auto  [transform:perspective(600px)_rotateX(-90deg)] [transform-origin:0_0_0]  opacity-0 invisible  transition-all duration-500  group-hover:opacity-100 group-hover:visible   group-hover:[transform:perspective(600px)_rotateX(0deg)]'>
                <div>
                  <ul className='font-normal'>
                    <Link href={"/pagelayout"}>
                      <li className='font-bold  hover:text-[#c09578]'>TABLES</li>
                      <li className='text-grey-400  hover:text-[#c09578]'>SIDE AND END TABLES</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>NEST AND TABLES</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>CONSOLE TABLE</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>COFFEE  TABLE SET</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>COFFEE TABLES</li>
                    </Link>
                  </ul>

                </div>
                <div>
                  <ul className='font-normal '>
                    <Link href={"/pagelayout"}>
                      <li className='font-bold hover:text-[#c09578]'>LIVING STORAGE</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>PRAYER UNITS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>DISPLEY UNITS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>SHOE RACKS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>CHEST OF DRAWERS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>CABINETS AND SIDEBOARDS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>TV UNITS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>BOOK SHELVES</li>
                    </Link>
                  </ul>
                </div>
                <div>
                  <ul className='font-normal'>
                    <Link href={"/pagelayout"}>
                      <li className='font-bold hover:text-[#c09578]'>MIRRORS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>WOODEN MIRRORS</li>
                    </Link>
                  </ul>
                </div>
              </div>
            </li>
            <li className='flex  relative items-center font-bold group  '>SOFA <MdKeyboardArrowDown />
              <div className='border min-w-[550px] bg-white p-[10px] grid grid-cols-3 gap-3 absolute top-5 z-50  right-auto  [transform:perspective(600px)_rotateX(-90deg)] [transform-origin:0_0_0]  opacity-0 invisible  transition-all duration-500  group-hover:opacity-100 group-hover:visible   group-hover:[transform:perspective(600px)_rotateX(0deg)]'>
                <div>
                  <ul className='font-normal'>
                    <Link href={"/pagelayout"}>
                      <li className='font-bold hover:text-[#c09578]'>SOFA CUM BED</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>WOODEN SOFA CUM BED</li>
                    </Link>
                  </ul>
                </div>
                <div>
                  <ul className='font-normal'>
                    <Link href={"/pagelayout"}>
                      <li className='font-bold hover:text-[#c09578]'>SOFA SETS</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>L SHAPE SOFA</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>1 SEATER SOFA</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>2 SEATER SOFA</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>3 SEATER SOFA</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>4 SEATER SOFA</li>
                    </Link>
                  </ul>
                </div>
                <div>
                  <ul className='font-normal'>
                    <Link href={"/pagelayout"}>
                      <li className='font-bold hover:text-[#c09578]'>SWIND JHULA</li>
                      <li className='text-grey-400 hover:text-[#c09578]'>WOODEN JHULA</li>
                    </Link>
                  </ul>
                </div>
              </div>
            </li >
            <li className='flex  relative items-center font-bold group '>PAGES <MdKeyboardArrowDown />
              <div className='border min-w-[250px] bg-white p-[10px]  absolute top-5 z-50 right-auto  [transform:perspective(600px)_rotateX(-90deg)] [transform-origin:0_0_0]  opacity-0 invisible  transition-all duration-500  group-hover:opacity-100 group-hover:visible   group-hover:[transform:perspective(600px)_rotateX(0deg)]'>
                <div>
                  <ul className="font-normal">
                    <li className="text-grey-400 hover:text-[#c09578]">
                      <Link href="/about-us">ABOUT US</Link>
                    </li>
                    <li className="text-grey-400 hover:text-[#c09578]">
                      <Link href="/cart">CART</Link>
                    </li>
                    <li className="text-grey-400 hover:text-[#c09578]">
                      <Link href="/checkout">CHECKOUT</Link>
                    </li>
                    <li className="text-grey-400 hover:text-[#c09578]">
                      <Link href="/faq">FREQUENTLY QUESTION</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            <li className='font-bold'><Link href={'/contact-us'}>CONTACT-US</Link></li>
          </ul>
        </div>


      </div>
      {/* //////isko scroll per set karna h */}
      {/* <div className=''>
       <div className='max-w-[800px] mx-auto grid grid-cols-[30%_auto] p-[10px] '>
        <div className='w-[200px]'>
          <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png" alt="" className='lg:w-[100%] sm:w-[30%]' />
        </div>
        <div className=' '>
        <div className='max-w-[750px]  text-[14px]  p-[10px] md:flex items-center justify-center hidden '>
         
          <ul className='flex gap-7 cursor-pointer'>
            <li className='text-[#c09578] font-bold'>HOME</li>
            <li className='flex  relative items-center font-bold group'>LIVING <MdKeyboardArrowDown   />
              <div className='border min-w-[550px] bg-white p-3 grid grid-cols-3 gap-3 absolute top-5 z-20     right-auto  [transform:perspective(600px)_rotateX(-90deg)] [transform-origin:0_0_0]  opacity-0 invisible  transition-all duration-500  group-hover:opacity-100 group-hover:visible   group-hover:[transform:perspective(600px)_rotateX(0deg)]'>
                <div>
                <ul className='font-normal'>
                  <Link href={"/pagelayout"}>
                  <li className='font-bold  hover:text-[#c09578]'>TABLES</li>
                <li className='text-grey-400  hover:text-[#c09578]'>SIDE AND END TABLES</li>
                <li className='text-grey-400 hover:text-[#c09578]'>NEST AND TABLES</li>
                <li className='text-grey-400 hover:text-[#c09578]'>CONSOLE TABLE</li>
                <li className='text-grey-400 hover:text-[#c09578]'>COFFEE  TABLE SET</li>
                <li className='text-grey-400 hover:text-[#c09578]'>COFFEE TABLES</li>
                </Link>
                </ul>
                
                </div>
                <div>
                <ul className='font-normal '>
                <Link href={"/pagelayout"}>
                  <li className='font-bold hover:text-[#c09578]'>LIVING STORAGE</li>
                <li className='text-grey-400 hover:text-[#c09578]'>PRAYER UNITS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>DISPLEY UNITS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>SHOE RACKS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>CHEST OF DRAWERS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>CABINETS AND SIDEBOARDS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>TV UNITS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>BOOK SHELVES</li>
                </Link>   
                </ul>
                </div>
                <div>
                <ul className='font-normal'>
                <Link href={"/pagelayout"}>
                  <li className='font-bold hover:text-[#c09578]'>MIRRORS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>WOODEN MIRRORS</li>
                </Link>
                </ul>
                </div>
              </div>
            </li>
            <li className='flex  relative items-center font-bold group  '>SOFA <MdKeyboardArrowDown />
            <div className='border min-w-[550px] bg-white p-[10px] grid grid-cols-3 gap-3 absolute top-5 z-50  right-auto  [transform:perspective(600px)_rotateX(-90deg)] [transform-origin:0_0_0]  opacity-0 invisible  transition-all duration-500  group-hover:opacity-100 group-hover:visible   group-hover:[transform:perspective(600px)_rotateX(0deg)]'>
                <div>
                <ul className='font-normal'>
                <Link href={"/pagelayout"}>
                  <li className='font-bold hover:text-[#c09578]'>SOFA CUM BED</li>
                <li className='text-grey-400 hover:text-[#c09578]'>WOODEN SOFA CUM BED</li>
                </Link>
                </ul>
                </div>
                <div>
                <ul className='font-normal'>
                <Link href={"/pagelayout"}>
                  <li className='font-bold hover:text-[#c09578]'>SOFA SETS</li>
                <li className='text-grey-400 hover:text-[#c09578]'>L SHAPE SOFA</li>
                <li className='text-grey-400 hover:text-[#c09578]'>1 SEATER SOFA</li>
                <li className='text-grey-400 hover:text-[#c09578]'>2 SEATER SOFA</li>
                <li className='text-grey-400 hover:text-[#c09578]'>3 SEATER SOFA</li>
                <li className='text-grey-400 hover:text-[#c09578]'>4 SEATER SOFA</li>
                </Link>
                </ul>
                </div>
                <div>
                <ul className='font-normal'>
                <Link href={"/pagelayout"}>
                  <li className='font-bold hover:text-[#c09578]'>SWIND JHULA</li>
                <li className='text-grey-400 hover:text-[#c09578]'>WOODEN JHULA</li>
                </Link>
                </ul>
                </div>
              </div>
            </li >
            <li className='flex  relative items-center font-bold group '>PAGES <MdKeyboardArrowDown />
            <div className='border min-w-[250px] bg-white p-[10px]  absolute top-5 z-50 right-auto  [transform:perspective(600px)_rotateX(-90deg)] [transform-origin:0_0_0]  opacity-0 invisible  transition-all duration-500  group-hover:opacity-100 group-hover:visible   group-hover:[transform:perspective(600px)_rotateX(0deg)]'>
                <div>
                <ul className='font-normal'>
                <Link href={'#'}>
                <li className='text-grey-400 hover:text-[#c09578]'><Link href={'/about-us'}> ABOUT US</Link></li>
                <li className='text-grey-400 hover:text-[#c09578]'><Link href={'/cart'}> CART </Link></li>
                <li className='text-grey-400 hover:text-[#c09578]'><Link href={'/'}> CHECKOUT </Link></li>
                <li className='text-grey-400 hover:text-[#c09578]'><Link href={'/faq'}> FREQUENTY QUESTION </Link></li>
                </Link>
                </ul>
                </div>
                             </div>
            </li>
            <li className='font-bold'><Link href={'/contact-us'}>CONTACT-US</Link></li>
          </ul>
        </div>


       </div>
        
       </div>
       </div> */}

    </div>
  )
}
