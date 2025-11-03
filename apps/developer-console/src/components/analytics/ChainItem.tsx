interface ChainItemProps {
  chain: string
  percent_requests: number
  success_rate: number
  error_rate: number
  avg_latency: number
  credit_usage: number
}

const ChainItem = ({
  chain,
  percent_requests,
  success_rate,
  error_rate,
  avg_latency,
  credit_usage,
}: ChainItemProps) => {
  return (
    <div className="border-dark-shade-2 flex items-center border-t px-5 py-6 text-sm">
      <div className="flex w-[19.66%] items-center gap-2 uppercase">
        <img src={`/assets/icons/${chain}.svg`} alt="" />
        {chain}
      </div>
      <div className="w-[13.66%]">{percent_requests}%</div>
      <div className="w-[12.66%]">
        <span className="bg-dark-shade-12 border-dark-shade-13 text-green-shade-1 rounded-3xl border px-2.5 py-1">
          {success_rate.toFixed(1)}%
        </span>
      </div>
      <div className="w-[12.66%]">
        <span className="bg-dark-shade-12 border-dark-shade-13 text-red-shade-1 rounded-3xl border px-2.5 py-1">
          {error_rate.toFixed(1)}%
        </span>
      </div>
      <div
        className="flex w-[20.66%] items-center gap-2 pr-4"
        style={{
          color: `${avg_latency > 100 ? "#BB6B6B" : "#87e7a1"}`,
        }}
      >
        <div className="flex h-[1rem] w-full items-center bg-[#22252C]">
          <div
            className="bg-green-shade-1 h-[1rem]"
            style={{
              width: `${30}%`,
              backgroundColor: `${avg_latency > 100 ? "#BB6B6B" : "#87e7a1"}`,
            }}
          />
          <div className="h-[1.5rem] border-r-2 border-white" />
        </div>
        {avg_latency}ms
      </div>
      <div className="flex w-[20.66%] items-center gap-2">
        <div className="bg-dark-shade-2 h-[.7rem] w-full rounded-full border-[.5px] border-[#393939]">
          <div
            className="bg-green-shade-1 h-[.7rem] rounded-full"
            style={{ width: `${credit_usage}%` }}
          />
        </div>
        {credit_usage}%
      </div>
    </div>
  )
}

export default ChainItem
