import Image from "next/image"
import OnboardingProgress from "./OnboardingProgress"

interface AuthContainerProps {
  title: string
  showProgress?: boolean
  children: React.ReactNode
  showVisualAsset?: boolean
  titleWidth: string
}

const AuthContainer = ({
  title,
  showProgress,
  children,
  showVisualAsset,
  titleWidth,
}: AuthContainerProps) => {
  return (
    <>
      {showVisualAsset ? (
        <div className="bg-dark-shade-1 font-aeonik flex flex-1 px-4 md:px-0">
          <div className="bg-grey-1 hidden w-[40%] flex-col items-center justify-center md:flex">
            <p className="w-[9.875rem] text-center text-2xl font-medium uppercase">
              wip for visual asset
            </p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-0 md:px-4">
            <div className="">
              <section className="flex flex-col gap-y-7">
                <div className="flex flex-col items-center">
                  <Image
                    src="/assets/icons/celerfi_logo_text.svg"
                    alt="CelerFi logo"
                    width={164}
                    height={54}
                    // className="text-center"
                  />
                </div>

                <h2
                  className={`w-full text-center text-2xl/[36px] font-medium capitalize sm:text-[2.5rem]/[50px] sm:${titleWidth}`}
                >
                  {title}
                </h2>
              </section>
              {/* {showProgress && <div>Progress</div>} */}
              <section>{children}</section>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-dark-shade-1 font-aeonik flex h-screen w-full flex-col items-center justify-center px-4 md:px-0">
          <div className="flex flex-col gap-y-2">
            <section>
              <div className="flex flex-col items-center">
                <Image
                  src="/assets/icons/celerfi_logo_text.svg"
                  alt="CelerFi logo"
                  width={164}
                  height={54}
                />
              </div>
              <h2
                className={`w-full text-center text-2xl/[36px] font-medium capitalize sm:text-[2.5rem]/[50px] sm:${titleWidth}`}
              >
                {title}
              </h2>
              {showProgress && <OnboardingProgress />}
            </section>
            <section className="">{children}</section>
          </div>
        </div>
      )}
    </>
  )
}

export default AuthContainer
