import { Button } from "@celerfi/ui"
import Image from "next/image"
import Link from "next/link"

const Header = () => {
  return (
    <header
      className="bg-dark-shade-5 border-grey-6 fixed top-[2.625rem] left-1/2 flex h-[4.1875rem] w-[86.13%] justify-between rounded-xl border border-solid px-4"
      style={{ transform: "translate(-50%)" }}
    >
      <Image
        src="/assets/icons/celerfi_logo_text.svg"
        alt="Logo"
        width={100}
        height={29}
      />
      <div className="flex items-center gap-x-4">
        <Link href="" className="px-8 py-4 text-sm font-bold">
          Documentation
        </Link>
        <Button className="h-12 w-[9.8125rem]">Join Beta</Button>
      </div>
    </header>
  )
}

export default Header
