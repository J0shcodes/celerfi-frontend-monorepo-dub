import { Button } from "@celerfi/ui"
import Image from "next/image"
import Link from "next/link"
import { FaDiscord } from "react-icons/fa6"
import { FaXTwitter } from "react-icons/fa6"
import { FaGithub } from "react-icons/fa6"
import { FaLinkedin } from "react-icons/fa6"
import { ExternalLink } from "lucide-react"

const Footer = () => {
  const externalLinksData = [
    {
      name: "Documentation",
      url: "",
    },
    {
      name: "Discord",
      url: "https://discord.com/invite/celerfi",
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/CelerFi",
    },
    {
      name: "Github",
      url: "",
    },
  ]
  return (
    <section className="bg-dark-shade-6 relative flex flex-col gap-y-[6.875rem] overflow-hidden px-24 pt-11 pb-[3.125rem]">
      <div className="bg-purple-1 absolute top-[90%] left-1/2 h-[17.5rem] w-[17.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"></div>
      <section className="flex justify-between">
        <div className="flex w-[19.25rem] flex-col gap-y-3">
          <div className="flex flex-col gap-y-4">
            <Image
              src="/assets/icons/celerfi_logo_text.svg"
              alt="Logo"
              width={120}
              height={35}
            />
            <p className="w-[13.5rem] text-sm">
              Our smart infrastructure helps companies power growth through
              seamless financial experiences
            </p>
          </div>
          <Button className="w-[8.25rem] rounded-lg">
            <Link href="mailto:info@celerfi.network">Contact Us</Link>
          </Button>
        </div>
        <div className="flex gap-x-[5.75rem]">
          <ul className="space-y-6">
            {externalLinksData.map((link, index) => (
              <li key={link.name}>
                <Link
                  href={link.url}
                  target="_blank"
                  className="flex gap-x-2.5 text-sm font-medium"
                >
                  <div>{link.name}</div>
                  <ExternalLink size={16} className="self-center" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="w-[9.5rem] text-sm">
            16192 Coastal Hwy, Lewes, DE 19958, USA
          </p>
        </div>
      </section>
      <section className="border-grey-6 border-t border-solid pt-[1.375rem]">
        <div className="flex justify-between">
          <div className="flex gap-x-3">
            <Link href="https://discord.com/invite/celerfi" target="_blank">
              <FaDiscord size={20} />
            </Link>
            <Link href="https://x.com/CelerFi" target="_blank">
              <FaXTwitter size={18} />
            </Link>
            <Link href="" target="_blank">
              <FaGithub size={18} />
            </Link>
            <Link
              href="https://www.linkedin.com/company/celerfi"
              target="_blank"
            >
              <FaLinkedin size={18} />
            </Link>
          </div>
          <p className="text-sm">© 2025 CelerFi Inc. All rights reserved.</p>
        </div>
      </section>
    </section>
  )
}

export default Footer
