import React, { use, useEffect, useState } from 'react';
import AuthContext from '../Auth/AuthContext';

const MyBits = () => {
    const {user} = use(AuthContext)
    console.log('from my bits',user.email);
    const [myBits,setMyBits] = useState([])
    useEffect(()=>{
        fetch(`http://localhost:3000/bits/?${user?.email}`)
        .then(res=>res.json())
        .then(data=>{
            console.log('my all bits',data);
            setMyBits(data)
        })
    },[user?.email])
    return (
        <div>
            it is bits section;
            <p>my total bits:{myBits.length}</p>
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
                    myBits.map((bid,index)=>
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
    );
};

export default MyBits;