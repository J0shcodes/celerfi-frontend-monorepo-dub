"use client"

import { useState } from "react"

import DashboardHeader from "@/components/DashboardHeader"
import RpcAnalyticsSummary from "@/components/analytics/commandCenter/RpcAnalyticSummary"
import IndexerAnalyticsSummary from "@/components/analytics/commandCenter/IndexerAnalyticsSummary"

export default function Home() {
  const [activeTab, setActiveTab] = useState<"rpc" | "indexer">("rpc")

  const renderServicesAnalyticsSummary = () => {
    if (activeTab === "rpc") return <RpcAnalyticsSummary />
    if (activeTab === "indexer") return <IndexerAnalyticsSummary />
  }

  return (
    <div className="flex flex-col gap-y-10">
      <div className="flex flex-col gap-y-2">
        <DashboardHeader
          title="Command Center"
          text="Monitor usage, track credits, and review activity from one place."
          hasButton={false}
          buttonText="Action"
        />
        <div className="border-dark-shade-2 flex h-[3.3125rem] gap-x-2 border-b border-solid">
          <button
            className={`h-full cursor-pointer rounded-none p-4 text-sm font-normal outline-none ${activeTab === "rpc" ? "border-b border-solid text-white" : "text-grey-12"}`}
            onClick={() => setActiveTab("rpc")}
          >
            CelerFi RPC
          </button>
          <button
            className={`h-full cursor-pointer rounded-none p-4 text-sm font-normal outline-none ${activeTab === "indexer" ? "border-b border-solid text-white" : "text-grey-12"}`}
            onClick={() => setActiveTab("indexer")}
          >
            CelerFi Indexer
          </button>
        </div>
      </div>

      {renderServicesAnalyticsSummary()}
    </div>
  )
}
