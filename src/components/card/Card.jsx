import ProfileBio from "./ProfileBio"
import ProfileContact from "./ProfileContact"
import ProfileHeader from "./ProfileHeader"
import ProfileImage from "./ProfileImage"
import ProfileRole from "./ProfileRole"

const Card = ({ image, name, phone, email, role, exp, bio }) => {
    return (
        <div className='p-6 max-w-sm w-full border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-center rounded-2xl shadow-sm'>

            <ProfileImage image={image} name={name} />
            <ProfileHeader name={name} />
            <ProfileContact phone={phone} email={email} />
            <ProfileRole role={role} exp={exp} />
            <ProfileBio bio={bio} />

        </div>
    )
}

export default Card