import React from 'react'

const AccountSetting = () => {
    return (
        <div className='mt-30 w-3/4 mx-auto text-center min-h-[70vh]'>
            <h1 className='text-3xl font-semibold text-green-600'>Account Settings</h1>
            <div className='w-3/4 mt-10'>


                <div className='flex border-white gap-5 items-center'>
                    <label htmlFor="">Username</label>
                    <input type="text" className="input validator" required placeholder="Username"
                        pattern="[A-Za-z][A-Za-z0-9\-]*" minLength={3} maxLength={30} title="Only letters, numbers or dash" />
                    <p className="validator-hint">
                        Must be 3 to 30 characters
                        <br />containing only letters, numbers or dash
                    </p>
                </div>
                <div className='flex border-white gap-5 items-center'>
                    <label htmlFor="">Password</label>
                    <input type="password" className="input validator" required placeholder="Password" minLength={8}
                        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                        title="Must be more than 8 characters, including number, lowercase letter, uppercase letter" />
                    <p className="validator-hint">
                        Must be more than 8 characters, including
                        <br />At least one number
                        <br />At least one lowercase letter
                        <br />At least one uppercase letter
                    </p>
                </div>
            </div>

        </div>
    )
}

export default AccountSetting
