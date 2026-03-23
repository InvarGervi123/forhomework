import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';

export default function FormEmail2() {

  const{register , handleSubmit ,  formState: { errors } , getValues, reset } = useForm();

  const onSub = (bodyData) => {

    delete bodyData.email2;

    reset();
    toast.success("Success: Email sended")
    console.log(bodyData);
  }

  return (
    <div>
      <h2>Order form 2</h2>
      <form className='col-md-6' onSubmit={handleSubmit(onSub)}>
        <label>Name:</label>
        <input {...register("user",{required:true,minLength:2})} type="text" className='form-control' />
        {errors.user && <small>*invalid name (min 2 chars)</small>}
        <label>Email:</label>
        {/* pattern- ביטוי רגולרי במקרה הזה שהפורמט של המייל תקין */}
        <input {...register("email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})} type="text" className='form-control' />
        {errors.email && <small>*invalid email </small>}

        {/* אינפוט של הכנסת המייל שוב לבדיקה */}
        <input {...register("email2",{required:true,validate:val => val == getValues("email")})} type="text" className='form-control' />
        {errors.email2 && <small>*Emails not match </small>}

        <label>Choose cake:</label>
        <select {...register("cake",{required:true})} className='form-select'>
          <option value="">Choose cake</option>
          <option value="lemon">Lemon cake</option>
          <option value="choclate">Choclate cake</option>
          <option value="kiwi">Kiwi cake</option>
        </select>
            {errors.cake && <small>*Choose cake !!!!</small>}
        <button className='btn btn-dark mt-3'>Order</button>
      </form>
    </div>
  )
}
