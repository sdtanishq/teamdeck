import React from 'react'

const ProfileImage = (props) => {
    return (
        <div className='flex justify-center mb-4'>
            <img
                src={props.image}
                alt={props.name}
                className='rounded-full w-24 h-24 object-cover ring-2 ring-gray-100 dark:ring-gray-800 shrink-0'
            />
        </div>
    )
}

export default ProfileImage