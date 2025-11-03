interface RegionItemProps {
  region: string
  requests_attended: number
  traffic_source: number
  avg_latency: number
  error_rate: number
  status: number
}

const RegionItem = ({
  region,
  requests_attended,
  traffic_source,
  avg_latency,
  error_rate,
  status,
}: RegionItemProps) => {
  return (
    <div className="border-dark-shade-2 flex items-center border-t px-5 py-6 text-sm">
      <div className="w-[16.66%] capitalize">{region}</div>
      <div className="w-[14.66%]">{requests_attended}%</div>
      <div className="w-[14.66%]">{traffic_source}%</div>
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
      <div className="w-[16.66%]">
        <span className="bg-dark-shade-12 border-dark-shade-13 text-red-shade-1 rounded-3xl border px-2.5 py-1">
          {error_rate.toFixed(1)}%
        </span>
      </div>
      <div className="w-[16.66%]">
        <span
          className="bg-dark-shade-12 border-dark-shade-13 rounded-3xl border px-2.5 py-1"
          style={{ color: `${status == 1 ? "#87e7a1" : "#e78787"}` }}
        >
          {status == 1 ? "Active" : "Inactive"}
        </span>
      </div>
    </div>
  )
}

export default RegionItem
