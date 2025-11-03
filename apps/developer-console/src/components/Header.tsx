import Image from "next/image"

const Header = () => {
  return (
    <header className="border-dark-shade-3 bg-dark-shade-1 flex justify-end border-b border-solid px-10 py-4">
      <div className="flex w-fit gap-x-2">
        <div className="bg-dark-shade-4 rounded px-2 py-1.5">
          <Image
            src="/assets/icons/header/bell.svg"
            alt="notification"
            width={18}
            height={18}
          />
        </div>
        <div className="bg-dark-shade-4 flex gap-2 rounded p-1.5">
          <Image
            src="/assets/icons/header/profile.svg"
            alt="profile Image"
            width={20}
            height={20}
          />
        </div>
      </div>
    </header>
  )
}

export default Header
