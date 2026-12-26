import React from 'react'

const ProfileBio = (props) => {
    return (
        <div className='mt-4'>
            <p className='text-center text-sm font-normal text-gray-600 dark:text-gray-300 leading-relaxed'>
                {props.bio}
            </p>
        </div>
    )
}

export default ProfileBio