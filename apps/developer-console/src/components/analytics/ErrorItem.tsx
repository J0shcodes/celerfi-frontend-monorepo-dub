interface ErrorItemProps {
  project_name: string
  project_time: string
  chain: string
  method: string
  error_type: string
  error_count: number
  error_rate: number
}
const getIntitals = (str: string) =>
  str
    .split(" ")
    .map(word => word.charAt(0))
    .join("")
const ErrorItem = ({
  project_name,
  project_time,
  chain,
  method,
  error_type,
  error_count,
  error_rate,
}: ErrorItemProps) => {
  return (
    <div className="border-dark-shade-2 flex items-center border-t px-5 py-6 text-sm">
      <div className="flex w-[20.66%] items-center gap-2">
        <span className="bg-dark-shade-10 rounded-md p-3 font-bold uppercase">
          {getIntitals(project_name)}
        </span>
        <div className="flex flex-col gap-1.5">
          <span className="font-medium capitalize">{project_name}</span>
          <span className="text-xs text-[#565656]">{project_time}</span>
        </div>
      </div>
      <div className="flex w-[19.66%] items-center gap-2 uppercase">
        <img src={`/assets/icons/${chain}.svg`} alt="" />
        {chain}
      </div>
      <div className="w-[16.66%]">{method}</div>
      <div className="w-[15.66%] capitalize">{error_type}</div>
      <div className="w-[13.66%]">{error_count.toLocaleString("en-us")}</div>
      <div className="w-[13.66%]">
        <span className="bg-dark-shade-12 border-dark-shade-13 text-red-shade-1 rounded-3xl border px-2.5 py-1">
          {error_rate.toFixed(1)}%
        </span>
      </div>
    </div>
  )
}

export default ErrorItem
