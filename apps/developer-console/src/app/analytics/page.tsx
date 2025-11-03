"use client"
import DashboardHeader from "@/components/DashboardHeader"
import { Card } from "@celerfi/ui"
import CelerFiAreaChart from "@/components/charts/AreaChart"
import TabNav from "@/components/TabNav"
import { useTabStore } from "@/store/UseTabStore"
import Table from "@/components/table/TableContainer"
import ChainItem from "@/components/analytics/ChainItem"
import MethodItem from "@/components/analytics/MethodItem"
import RegionItem from "@/components/analytics/RegionItem"
import ErrorItem from "@/components/analytics/ErrorItem"

const tabs = [
  { label: "by chain", value: "by-chain" },
  { label: "by method", value: "by-method" },
  { label: "region", value: "region" },
  { label: "errors", value: "errors" },
]

const percentageChange = -35

const status = [
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "up" },
  { status: "down" },
  { status: "down" },
  { status: "down" },
  { status: "down" },
  { status: "down" },
]

const columns_chain = [
  {
    key: "chain",
    label: "chain",
    width: 19.66,
  },
  {
    key: "percent-requests",
    label: "% of requests",
    width: 13.66,
  },
  {
    key: "success",
    label: "success rate",
    width: 12.66,
  },
  {
    key: "error",
    label: "error rate",
    width: 12.66,
  },
  {
    key: "latency",
    label: "avg latency",
    width: 20.66,
  },
  {
    key: "credit",
    label: "credit usage",
    width: 20.66,
  },
]
const columns_method = [
  {
    key: "chain",
    label: "chain",
    width: 19.66,
  },
  {
    key: "method",
    label: "methods",
    width: 13.66,
  },
  {
    key: "requests",
    label: "requests",
    width: 12.66,
  },
  {
    key: "error",
    label: "error rate",
    width: 12.66,
  },
  {
    key: "latency",
    label: "avg latency",
    width: 20.66,
  },
  {
    key: "credit",
    label: "credit usage",
    width: 20.66,
  },
]
const columns_region = [
  {
    key: "region",
    label: "region",
    width: 16.66,
  },
  {
    key: "requests-attended",
    label: "requests attended",
    width: 14.66,
  },
  {
    key: "traffic",
    label: "traffic source",
    width: 14.66,
  },
  {
    key: "latency",
    label: "avg latency",
    width: 20.66,
  },
  {
    key: "error",
    label: "error rate",
    width: 16.66,
  },
  {
    key: "status",
    label: "status",
    width: 16.66,
  },
]
const columns_errors = [
  {
    key: "project",
    label: "project",
    width: 20.66,
  },
  {
    key: "chain",
    label: "chain",
    width: 19.66,
  },
  {
    key: "method",
    label: "method",
    width: 16.66,
  },
  {
    key: "error-type",
    label: "error type",
    width: 15.66,
  },
  {
    key: "error-count",
    label: "error count",
    width: 13.66,
  },
  {
    key: "error-rate",
    label: "error rate",
    width: 13.66,
  },
]

const AnalyticsPage = () => {
  const currentTab = useTabStore(s => s.getTab("analytics"))

  return (
    <div className="flex flex-col gap-y-10">
      <DashboardHeader
        title="RPC Analytics"
        text="Track request volume, latency, and errors across chains and methods."
        hasButton={false}
      />

      <div className="flex items-stretch gap-5">
        <Card className="w-1/3" title="TOTAL REQUESTS">
          <div className="flex flex-col justify-between gap-1">
            <div>
              <span className="text-[2rem] font-bold">2.4M</span>
            </div>

            <div className="flex items-center">
              <div className="flex items-center gap-1 text-sm font-medium">
                <div
                  className={`px-.5 flex items-center gap-1 rounded-lg border px-2`}
                  style={{
                    borderColor: `${percentageChange > 0 ? "#28552699" : "#55262699"}`,
                    backgroundColor: `${percentageChange > 0 ? "#26552680" : "#55262680"}`,
                  }}
                >
                  <img
                    src={`/assets/icons/percent-${percentageChange > 0 ? "green" : "red"}.svg`}
                    alt=""
                  />
                  <span
                    style={{
                      color: `${percentageChange > 0 ? "#87e78a" : "#e78787"}`,
                    }}
                  >
                    {percentageChange}%
                  </span>
                </div>
                <span className="text-grey-1">from yesterday</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="w-1/3" title="AVG RESPONSE TIME">
          <div className="flex flex-col justify-between gap-1">
            <div>
              <span className="text-[2rem] font-bold">12MS</span>
            </div>

            <div className="flex items-center">
              <div className="flex items-center gap-1 text-sm font-medium">
                <div
                  className={`px-.5 flex items-center gap-1 rounded-lg border px-2`}
                  style={{
                    borderColor: `${percentageChange > 0 ? "#28552699" : "#55262699"}`,
                    backgroundColor: `${percentageChange > 0 ? "#26552680" : "#55262680"}`,
                  }}
                >
                  <img
                    src={`/assets/icons/percent-${percentageChange > 0 ? "green" : "red"}.svg`}
                    alt=""
                  />
                  <span
                    style={{
                      color: `${percentageChange > 0 ? "#87e78a" : "#e78787"}`,
                    }}
                  >
                    {percentageChange}%
                  </span>
                </div>
                <span className="text-grey-1">from yesterday</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="w-1/3" title="CREDITS USED">
          <div className="flex flex-col justify-between gap-1">
            <div>
              <span className="text-[2rem] font-bold">
                10/<span className="text-grey-4">1000</span>
              </span>
            </div>

            <div className="flex items-center gap-1">
              {status.map((day, index) => (
                <div
                  key={index}
                  className="h-[1.5rem] w-1/35 rounded-[2px]"
                  style={{
                    backgroundColor: `${day.status == "up" ? "#059669" : "#EA4335"}`,
                  }}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="flex items-center gap-3">
        <Card className="w-1/2" title="REQUEST VOLUME RATE">
          <CelerFiAreaChart height={300} />
          <div className="mt-5 flex items-center gap-2 text-sm">
            <span className="bg-blue-shade-5 h-[1rem] w-[1rem] rounded-md" />
            <span>RPC Requests</span>
          </div>
        </Card>
        <Card className="w-1/2" title="LATENCY DISTRIBUTION">
          <CelerFiAreaChart height={300} />
          <div className="mt-5 flex items-center gap-2 text-sm">
            <span className="bg-blue-shade-5 h-[1rem] w-[1rem] rounded-md" />
            <span>RPC Requests</span>
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <TabNav page="analytics" tabs={tabs} />
        {currentTab === "by-chain" && (
          <Table
            headerTitle="By Chain"
            columns={columns_chain}
            hasFilter={false}
          >
            <ChainItem
              chain="ethereum"
              percent_requests={45}
              success_rate={0.3}
              error_rate={1.0}
              avg_latency={15}
              credit_usage={45}
            />
            <ChainItem
              chain="solana"
              percent_requests={25}
              success_rate={0.3}
              error_rate={1.0}
              avg_latency={200}
              credit_usage={45}
            />
            <ChainItem
              chain="base"
              percent_requests={15}
              success_rate={76.1}
              error_rate={3.54}
              avg_latency={15}
              credit_usage={45}
            />
            <ChainItem
              chain="avalanche"
              percent_requests={45}
              success_rate={0.3}
              error_rate={1.0}
              avg_latency={15}
              credit_usage={45}
            />
          </Table>
        )}
        {currentTab === "by-method" && (
          <Table
            headerTitle="By Method"
            columns={columns_method}
            hasFilter={false}
          >
            <MethodItem
              chain="ethereum"
              method="eth_call"
              requests="800K"
              error_rate={1.0}
              avg_latency={15}
              credit_usage={45}
            />
            <MethodItem
              chain="aptos"
              method="getAccountInfo"
              requests="30K"
              error_rate={1.0}
              avg_latency={15}
              credit_usage={45}
            />
            <MethodItem
              chain="ethereum"
              method="eth_call"
              requests="800K"
              error_rate={0.05}
              avg_latency={15}
              credit_usage={45}
            />
            <MethodItem
              chain="ethereum"
              method="eth_call"
              requests="800K"
              error_rate={1.0}
              avg_latency={200}
              credit_usage={45}
            />
          </Table>
        )}
        {currentTab === "region" && (
          <>
            <div className="border-dark-shade-2 h-[75vh] rounded border bg-black" />
            <Table
              headerTitle="Region"
              columns={columns_region}
              hasFilter={false}
            >
              <RegionItem
                region="US-East"
                requests_attended={10}
                traffic_source={10}
                avg_latency={15}
                error_rate={1.0}
                status={1}
              />
              <RegionItem
                region="US-West"
                requests_attended={10}
                traffic_source={10}
                avg_latency={15}
                error_rate={1.0}
                status={0}
              />
              <RegionItem
                region="EU-West"
                requests_attended={10}
                traffic_source={10}
                avg_latency={15}
                error_rate={1.0}
                status={1}
              />
              <RegionItem
                region="Asia-Pacific"
                requests_attended={10}
                traffic_source={10}
                avg_latency={15}
                error_rate={1.0}
                status={0}
              />
            </Table>
          </>
        )}
        {currentTab === "errors" && (
          <Table
            headerTitle="Errors"
            columns={columns_errors}
            hasFilter={false}
          >
            <ErrorItem
              project_name="telegram bot"
              project_time="12:15 UTC"
              chain="ethereum"
              method="eth_call"
              error_type="timeout"
              error_count={1240}
              error_rate={1.0}
            />
            <ErrorItem
              project_name="telegram bot"
              project_time="12:15 UTC"
              chain="base"
              method="eth_call"
              error_type="timeout"
              error_count={1240}
              error_rate={1.0}
            />
            <ErrorItem
              project_name="telegram bot"
              project_time="12:15 UTC"
              chain="aptos"
              method="eth_call"
              error_type="timeout"
              error_count={1240}
              error_rate={1.0}
            />
            <ErrorItem
              project_name="telegram bot"
              project_time="12:15 UTC"
              chain="ethereum"
              method="eth_call"
              error_type="timeout"
              error_count={1240}
              error_rate={1.0}
            />
          </Table>
        )}
      </div>
    </div>
  )
}

export default AnalyticsPage
