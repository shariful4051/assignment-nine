import React, { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import AuthContext from '../Auth/AuthContext';
import Swal from 'sweetalert2';

const RecentCardDetails = () => {

    const [bids,setBids] = useState([])

   

    const {user}  = use(AuthContext)
    const product = useLoaderData()
    console.log('from details',product);
    const bidModalRef = useRef()
   

    const handleBid =()=>{
        bidModalRef.current.showModal()
    }
    const handleBidSubmit =(e)=>{
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        const photo = user?.photoURL;
        const id = product?._id;
        
       
        const newBid = {id,name,email,bid,photo}
         console.log(name,email,bid,product._id,newBid);

         fetch('http://localhost:3000/bits',{
            method:'post',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(newBid)
         })
         .then(res=>res.json())
         .then(data=>{
            console.log('after post bid0',data);

            if(data.insertedId){
               // newBid?._id=data.insertedId;

             // bidModalRef.current.closed();
              newBid._id = data.insertedId;
             const newBids=([...bids,newBid])
             newBids.sort((a,b)=>{b.bid-a.bid})
             setBids(newBids)

            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Your work has been saved",
                showConfirmButton: false,
                timer: 1500
                })
                }
         })
    }

     useEffect(()=>{
        fetch(`http://localhost:3000/bits/product/${product?._id}`)
        .then(res=>res.json())
        .then(data=>{
            console.log('bit data',data);
            setBids(data)
        })
     },[product?._id])
    return (
        <div>
            <p>it is recent cardDetails</p>
            <p>title:{product.title}</p>
            <button onClick={handleBid} className='btn bg-primary text-white font-bold'> I want to buy this product</button>
            <p>bids for this product:{bids.length}</p>

            <div>
             <div>
                
                  
            
                 <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                    <tr>
                        <th>
                        <label>
                        Sr no.
                        </label>
                        </th>
                        <th>Name</th>
                        <th>Email</th>
                        <th> Bit price</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {/* row 1 */}
                   {
                    bids.map((bid,index)=>
                     <tr>
                        <th>
                        <label>
                            {index+1}
                        </label>
                        </th>
                        <td>
                        <div className="flex items-center gap-3">
                            <div className="avatar">
                            <div className="mask mask-squircle h-12 w-12">
                                <img
                                src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                alt="Avatar Tailwind CSS Component" />
                            </div>
                            </div>
                            <div>
                            <div className="font-bold">{bid.name}</div>
                            <div className="text-sm opacity-50">Bangladesh</div>
                            </div>
                        </div>
                        </td>
                        <td>
                        {bid.email}
                        
                       
                        </td>
                        <td>{bid.bid}</td>
                        <th>
                        <button className="btn btn-ghost btn-xs">details</button>
                        </th>
                    </tr>)
                   }
                    
                    
                    
                    
                    </tbody>
                
                </table>
                </div>
               
             </div>
            </div>




                        {/* Open the modal using document.getElementById('ID').showModal() method */}
           
            <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
                <h3 className="font-bold text-lg">Bid for this product</h3>
                <p className="py-4">Press ESC key or click the button below to close</p>

                <form onSubmit={handleBidSubmit}>
                     <fieldset className="fieldset">

                        <label className="label">Name</label>
                         <input type="text" name="name" className="input" defaultValue={user?.displayName} readOnly />

                    <label className="label">Email</label>
                    <input type="email" name="email" className="input" defaultValue={user?.email} readOnly />

                    <label className="label">Bid</label>
                    <input type="text" className="input" name="bid" placeholder="Yout bid" />
                    
                  
                    <button className="btn btn-neutral mt-4">Bit now</button>
                    </fieldset>
                </form>
                <div className="modal-action">
                <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn">Close</button>
                </form>
                </div>
            </div>
            </dialog>
        </div>
    );
};

export default RecentCardDetails;