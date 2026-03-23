import React from 'react'
import { useForm } from 'react-hook-form'

export default function FormStart1() {
    const{register , handleSubmit ,  formState: { errors } } = useForm();

    const onSub = (BodyData) => {
        console.log(BodyData);
    }

  return (
    <div>
      <h2>Hool Form</h2>
      <form onSubmit={handleSubmit(onSub)} className='col-md-6'>
        <label>Name:</label>
        <input {...register("user",{required:true,minLength:2})} type="text" className='form-control' />
        {errors.user && <small>* name invalid (min 2 chars)</small>}
        <label>Phone:</label>
        <input {...register("phone",{required:true,minLength:9})} type="text" className='form-control' />
        {errors.user && <small>* name invalid (min 2 chars)</small>}
        <button className='btn btn-success mt-2'>Send</button>
      </form>
    </div>
  )
}