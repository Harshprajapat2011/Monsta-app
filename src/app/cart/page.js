"use client";
import Link from 'next/link';
import React, { useEffect } from 'react';
import { FaChevronRight, FaTrashAlt } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { cartDataList, updateQty } from '../slice/cartSlice';

export default function Cart() {
  const cartData = useSelector((store) => store.cartStore.cart);
  const imagePath = useSelector((store) => store.cartStore.imagePath);
  const token = useSelector((store) => store.loginStore.token);
  const dispatch = useDispatch();

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASEURL;

  const getCartData = () => {
    axios.post(`${apiBaseUrl}/cart/show-cart`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.data)
      .then((finalRes) => {
        dispatch(cartDataList({ cartData: finalRes.data, imagePath: finalRes.staticPath }));
      });
  };

  useEffect(() => {
    if (token) {
      getCartData();
    } else {
      dispatch(cartDataList({ cartData: [], imagePath: '' }));
    }
  }, [token]);

  const subtotal = cartData.reduce((total, item) => total + item.product.productSalesPrice * item.qty, 0);

  return (
    <div>
      <div>
                <h1 className='text-[40px] font-extrabold font-serif text-center pt-6 pb-2'>CART</h1>
            </div>
      {/* Breadcrumb */}
      <div className='border-b-2 max-w-full mx-auto flex justify-center items-center gap-2 text-xl py-2'>
        <Link href="/"><p className='hover:text-orange-400 cursor-pointer text-[18px]'>Home</p></Link>
        <FaChevronRight className='hover:text-orange-200 text-[18px]' />
        <p className='text-orange-400 text-[18px]'>Shopping Cart</p>
      </div>

      {/* Empty Cart */}
      {cartData.length === 0 ? (
        <div className='text-center py-10'>
          <img className='mx-auto w-64' src='https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/my-Order.jpg' />
          <h2 className='text-xl mt-4'>Your shopping cart is empty!</h2>
        </div>
      ) : (
        <div className="min-h-screen bg-white px-4 md:px-20 py-10">
          <h1 className="text-2xl font-semibold text-center mb-6">Shopping Cart</h1>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items Table */}
            <div className="flex-1 overflow-x-auto">
              <table className="min-w-full border border-gray-200">
                <thead className="bg-gray-100">
                  <tr className="text-left text-sm font-semibold text-gray-700">
                    <th className="p-4">Product</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cartData.map((v, i) => (
                    <tr key={i} className="border-t">
                      <td className="p-4 flex items-center gap-4">
                        <img
                          src={imagePath + v.product.productImage}
                          alt=""
                          className='w-16 h-16 object-cover'
                        />
                        <p className="text-sm">{v.product.productName}</p>
                      </td>
                      <td className="p-4 text-sm">Rs. {v.product.productSalesPrice}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 border px-2 py-1 w-fit rounded">
                          <button className="px-2"
                          onClick={() => dispatch(updateQty({ productId: v.product._id, type: 'dec' }))}
                          >-</button>
                          <span>{v.qty}</span>
                          <button className="px-2"
                          onClick={() => dispatch(updateQty({ productId: v.product._id, type: 'inc' }))}
                          >+</button>
                        </div>
                      </td>
                      <td className="p-4 text-sm">Rs. {v.product.productSalesPrice * v.qty}</td>
                      <td className="p-4">
                        <button>
                          <FaTrashAlt className="text-red-500" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cart Summary */}
            <div className="w-full lg:w-1/3 border border-gray-200 rounded p-6">
              <h2 className="text-lg font-semibold mb-4">Cart Summary</h2>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>Rs. {subtotal}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Total</span>
                <span>Rs. {subtotal}</span>
              </div>
              <button className="w-full bg-[#c09578] text-white py-2 rounded hover:bg-[#a07b61] mb-2">
                Proceed to Checkout
              </button>
              <button className="w-full border border-gray-300 py-2 rounded hover:bg-gray-100">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
