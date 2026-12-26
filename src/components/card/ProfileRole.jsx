import React from 'react'

const ProfileRole = (props) => {
    return (
        <div className='my-3 text-gray-800 dark:text-gray-200'>
            <h3 className='text-base font-semibold text-indigo-600 dark:text-indigo-400'>
                {props.role}
            </h3>
            <span className='text-xs font-medium text-gray-500 dark:text-gray-400'>
                {props.exp}
            </span>
        </div>
    )
}

export default ProfileRole