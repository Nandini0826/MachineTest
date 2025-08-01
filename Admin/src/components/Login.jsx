import React from 'react'

const Login = () => {
    const onSubmit = async (e) => {
        console.log(email, password)
        try {
            e.preventDefault
            
        }
        catch (e)
{
    
        }
    }
  return (
      <div className=''>
          <form>
              <input
          type="email"
          value= "email"
          className="w-full px-3 py-2 border bg-[#061039] text-[#E1F0F5] rounded"
          placeholder="Email"
          required
        />
          </form>
    </div>
  )
}

export default Login