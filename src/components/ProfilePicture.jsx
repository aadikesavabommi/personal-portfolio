function ProfilePicture() {
  return (
    <div className="profile-picture mb-8">

      <div className="profile-image">

        <img
          src="/profilepic-optimized.jpg"
          alt="Aadi Kesava Reddy Bommi"
          width={600}
          height={534}
          loading="eager"
          fetchPriority="high"
        />

      </div>

    </div>
  )
}

export default ProfilePicture