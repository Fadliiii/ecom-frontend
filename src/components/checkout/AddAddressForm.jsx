import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { FaAddressCard } from 'react-icons/fa';
import InputField from '../shared/inputField';
import { useDispatch, useSelector } from "react-redux";
import toast from 'react-hot-toast';
import { sp } from "react";
import { addUpdateUserAddress } from '../../store/action';
import Spinner from '../shared/Spinner';

const AddAddressForm = ({ address,setOpenAddressModal}) => {
    const dispatch = useDispatch();
    
     const { btnLoader } = useSelector((state)=> state.errors);
     const {
            register,
            handleSubmit,
            reset,
            setValue,
            formState:{errors},
        } = useForm ({
            mode:"onTouched",
        });

        const onSaveAddressHandler = async(data)=>{
             console.log("Selected Address ID:", address?.addressId);
        dispatch(addUpdateUserAddress(
            data,
            toast,
            address?.addressId,
            setOpenAddressModal
        ));
       
    };

    useEffect(()=>{
        if(address?.addressId){
            setValue("buildingName",address?.buildingName);
            setValue("city",address?.city);
            setValue("street",address?.street);
            setValue("state",address?.state);
            setValue("pincode",address?.pincode);
            setValue("country",address?.country);
            }
        },[address])
  return (
      <div className="">
            <form
            onSubmit={handleSubmit(onSaveAddressHandler)}
            className="">
                <div className="flex justify-center items-center mb-4 font-semibold text-2xl text-slate-800 py-2 px-4">
                    <FaAddressCard className="mr-2 text-2xl"/>
                      {!address?.addressId ?
                       "Add Address" : 
                       "Upate Address"
                       } 
                </div>
            <div className="flex flex-col gap-3">
                 
                 <InputField
                    label="Building Name"
                    required
                    id="buildingName"
                    type="text"
                    min="5"
                    message="*Buildiing is required"
                    placeholder="Enter your building"
                    register={register}
                    errors={errors}
                 />

                  <InputField
                    label="City"
                    required
                    id="city"
                    type="text"
                    message="*City is required"
                    placeholder="Enter City"
                    register={register}
                    errors={errors}
                 />
                 
                  <InputField
                    label="State"
                    required
                    id="state"
                    type="text"
                    message="*State is required"
                    placeholder="Enter State"
                    register={register}
                    errors={errors}
                 />

                 
                  <InputField
                    label="Pincode"
                    required
                    id="pincode"
                    type="text"
                    min="5"
                    message="*pincode is required"
                    placeholder="Enter Pincode"
                    register={register}
                    errors={errors}
                 />
                 
                  <InputField
                    label="Street"
                    required
                    id="street"
                    type="text"
                    min="5"
                    message="*Street is required"
                    placeholder="Enter Street"
                    register={register}
                    errors={errors}
                 />
                 
                  <InputField
                    label="Country"
                    required
                    id="country"
                    type="text"
                    message="*Country is required"
                    placeholder="Enter Country"
                    register={register}
                    errors={errors}
                 />
            </div>
                <button
                 disabled={btnLoader}
                 className="text-white bg-custom-blue px-4 py-2 rounded-b-md mt-4"
                 type="submit">
                    {btnLoader ? (
                        <>
                        <Spinner/>
                        Loading...
                        </>
                    ): (
                        <>Save</>
                    )}
                 </button>
            </form> 
        </div>
  )
}

export default AddAddressForm
