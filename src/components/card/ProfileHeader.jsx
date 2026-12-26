import React from 'react'

const ProfileHeader = (props) => {
    return (
        <h2 className='text-center text-2xl font-bold text-gray-900 dark:text-white my-1'>
            {props.name}
        </h2>
    )
}

export default ProfileHeader