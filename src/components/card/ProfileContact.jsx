import React from 'react'

const ProfileContact = (props) => {
    return (
        <div className='my-2 text-sm text-gray-500 dark:text-gray-400 space-y-1'>
            <p className='break-all'>Email: {props.email}</p>
            <p>Phone: {props.phone}</p>
        </div>
    )
}

export default ProfileContact