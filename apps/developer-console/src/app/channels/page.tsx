"use client"

import React, { useState } from "react"
import { Modal, Select } from "antd"
import CustomCard from "@/components/channels/CustomCard"
import Image from "next/image"
import { Button } from "@celerfi/ui"

const Page = () => {
  const [cards, setCards] = useState([
    {
      image: "/assets/channels/gmail.svg",
      title: "Gmail",
      link: "Gmail.com",
      text: "Integrating your mail will deliver alerts directly to your inbox for quick visibility.",
      integrate: "Integrate",
      remove: "Remove",
    },
    {
      image: "/assets/channels/slack.svg",
      title: "Slack",
      link: "Slack.com",
      text: "Send alerts directly to your Slack channels to keep your team updated in real time.",
      integrate: "Integrate",
      remove: "Remove",
    },
    {
      image: "/assets/channels/discord.svg",
      title: "Discord",
      link: "Discord.com",
      text: "Push alerts to your Discord server to notify devs or community members instantly.",
      integrate: "Integrate",
      remove: "Remove",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState({
    name: "",
    description: "",
    url: "",
    method: "POST",
    alertSeverityInline: "All Alerts",
    alertSeverity: "All Alerts",
  })
  const [signingSecretEnabled, setSigningSecretEnabled] = useState(true)
  const [signingSecret, setSigningSecret] = useState("wh_secret_or63ru2vb")

  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false)
  const [isSlackModalOpen, setIsSlackModalOpen] = useState(false)
  const [isGmailModalOpen, setIsGmailModalOpen] = useState(false)
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(
    null
  )

  const handleConfirmRemove = () => {
    if (selectedCardIndex !== null) {
      setCards(cards.filter((_, idx) => idx !== selectedCardIndex))
    }
    setIsRemoveModalOpen(false)
  }

  const handleAddWebhook = () => {
    let hostname = ""
    try {
      const raw = (form.url || "").trim()
      const normalized =
        raw && !/^https?:\/\//i.test(raw) ? `https://${raw}` : raw
      hostname = normalized ? new URL(normalized).hostname : ""
    } catch {
      hostname = ""
    }

    const createdCard = {
      image: "/assets/channels/hooksvg.svg",
      title: form.name || "Webhook",
      link: hostname || "",
      text: form.description || "",
      integrate: "Integrate",
      remove: "Remove",
    }

    setCards([...cards, createdCard])
    setIsModalOpen(false)
    setForm({
      name: "",
      description: "",
      url: "",
      method: "POST",
      alertSeverityInline: "All Alerts",
      alertSeverity: "All Alerts",
    })
    setSigningSecretEnabled(true)
    setSigningSecret("wh_secret_" + Math.random().toString(36).slice(2, 10))
  }

  return (
    <>
      <header>
        <h1 className="text-[2rem] font-[500] text-white">Channels</h1>
        <p className="text-base font-normal text-[#B8B8B8]">
          Manage how your alerts are delivered across different services.
        </p>
      </header>

      <main className="mt-5">
        <div className="cards grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <CustomCard
              key={index}
              {...card}
              onIntegrate={() => {
                if (card.title.toLowerCase() === "slack") {
                  setIsSlackModalOpen(true)
                  return
                }
                if (card.title.toLowerCase() === "gmail") {
                  setIsGmailModalOpen(true)
                  return
                }
              }}
              onRemove={() => {
                setSelectedCardIndex(index)
                setIsRemoveModalOpen(true)
              }}
            />
          ))}

          <div
            onClick={() => setIsModalOpen(true)}
            className="border-dark-shade-2 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed px-[65.5px] py-[47px] text-[#B8B8B8]"
          >
            <Image
              src="/assets/channels/hooksvg.svg"
              width={32}
              height={32}
              alt="hook icon"
            />
            <h1>Add Webhook</h1>
            <p className="w-full text-center text-[12px]">
              Create a custom webhook integration
            </p>
          </div>
        </div>

        {/* remove cards */}
        <Modal
          title={
            <span className="text-[16px] font-[500] text-white">
              Confirm Removal
            </span>
          }
          open={isRemoveModalOpen}
          onCancel={() => setIsRemoveModalOpen(false)}
          closable={false}
          width={350}
          centered
          footer={[
            <Button
              key="remove"
              variant="danger"
              onClick={handleConfirmRemove}
              fullWidth
            >
              Confirm Remove
            </Button>,
            <Button
              key="cancel"
              variant="outline"
              style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.05)" }}
              onClick={() => setIsRemoveModalOpen(false)}
              fullWidth
            >
              Cancel
            </Button>,
          ]}
          styles={{
            content: {
              backgroundColor: "#141414",
              borderRadius: 12,
              boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
              border: "1px solid #262626",
              width: "400px",
            },
            header: {
              backgroundColor: "#141414",
              borderBottom: "1px solid #1F1F24",
              paddingBottom: "16px",
            },
            body: {
              backgroundColor: "#141414",
            },
            footer: {
              backgroundColor: "#141414",
              borderTop: "none",
              display: "flex",
              gap: 12,
              justifyContent: "flex-start",
            },
          }}
        >
          <p className="mt-2 text-center text-[18px] leading-7 text-white">
            Are you sure you want to remove this channel. Alerts will no longer
            be delivered here.
          </p>
        </Modal>
      </main>
      {/* Gmail Integration Modal */}
      <Modal
        title={
          <span className="text-[16px] font-[500] text-white">
            Configure Email integration
          </span>
        }
        open={isGmailModalOpen}
        onCancel={() => setIsGmailModalOpen(false)}
        footer={null}
        closable={false}
        width={480}
        centered
        styles={{
          content: {
            backgroundColor: "#141414",
            borderRadius: 12,
            boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
            border: "1px solid #262626",
          },
          header: {
            backgroundColor: "#141414",
            borderBottom: "1px solid #1F1F24",
            paddingBottom: "12px",
          },
          body: { backgroundColor: "#141414" },
          footer: { backgroundColor: "#141414" },
        }}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">
              Email Recipients
            </label>
            <input
              className="w-full rounded-md border border-[#262626] bg-[#1E2025] px-3 py-2 text-white placeholder-[#6b6b6b] outline-none"
              placeholder="admin@company.com"
              defaultValue="admin@company.com"
            />
            <Button
              variant="outline"
              className="bg-dark-shade-4 mt-2 w-fit rounded-full border-0 px-3 py-1 text-sm font-medium text-[#C587FF]"
            >
              + Add Recipients
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[13px] text-[#f5f5f5]">
                Delivery Mode
              </label>
              <Select
                className="w-full"
                rootClassName="dark-select"
                dropdownStyle={{
                  backgroundColor: "#1E2025",
                  border: "1px solid #262626",
                }}
                placeholder="Select mode"
                options={[
                  { value: "immediate", label: "Immediate" },
                  { value: "batched", label: "Batched" },
                  { value: "scheduled", label: "Scheduled" },
                ]}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[13px] text-[#f5f5f5]">Format</label>
              <Select
                className="w-full"
                rootClassName="dark-select"
                dropdownStyle={{
                  backgroundColor: "#1E2025",
                  border: "1px solid #262626",
                }}
                placeholder="Select format"
                options={[
                  { value: "html", label: "HTML" },
                  { value: "text", label: "Text" },
                  { value: "markdown", label: "Markdown" },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">Alert Severity</label>
            <Select
              className="w-full"
              rootClassName="dark-select"
              dropdownStyle={{
                backgroundColor: "#1E2025",
                border: "1px solid #262626",
              }}
              defaultValue="All Alerts"
              options={[
                { value: "All Alerts", label: "All Alerts" },
                { value: "High Only", label: "High Only" },
                { value: "Medium and High", label: "Medium and High" },
              ]}
            />
          </div>

          <div className="mt-1 flex gap-3">
            <Button variant="primary" fullWidth>
              Save and Enable
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsGmailModalOpen(false)}
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
      {/* End Gmail Integration Modal */}
      {/* Slack Integration Modal */}
      <Modal
        title={
          <span className="text-[16px] font-[500] text-white">
            Configure Slack integration
          </span>
        }
        open={isSlackModalOpen}
        onCancel={() => setIsSlackModalOpen(false)}
        footer={null}
        closable={false}
        width={480}
        centered
        styles={{
          content: {
            backgroundColor: "#141414",
            borderRadius: 12,
            boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
            border: "1px solid #262626",
          },
          header: {
            backgroundColor: "#141414",
            borderBottom: "1px solid #1F1F24",
            paddingBottom: "12px",
          },
          body: { backgroundColor: "#141414" },
          footer: { backgroundColor: "#141414" },
        }}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Image
              src="/assets/channels/slack.svg"
              width={36}
              height={36}
              alt="slack"
            />
            <Image
              src="/assets/icons/celerfi-logo.svg"
              width={28}
              height={28}
              alt="celerfi"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">Slack Channel</label>
            <Select
              className="w-full"
              rootClassName="dark-select"
              dropdownStyle={{
                backgroundColor: "#1E2025",
                border: "1px solid #262626",
              }}
              defaultValue="#alerts"
              options={[
                { value: "#alerts", label: "#alerts" },
                { value: "#incidents", label: "#incidents" },
                { value: "#ops", label: "#ops" },
              ]}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">Alert Severity</label>
            <Select
              className="w-full"
              rootClassName="dark-select"
              dropdownStyle={{
                backgroundColor: "#1E2025",
                border: "1px solid #262626",
              }}
              defaultValue="All Alerts"
              options={[
                { value: "All Alerts", label: "All Alerts" },
                { value: "High Only", label: "High Only" },
                { value: "Medium and High", label: "Medium and High" },
              ]}
            />
          </div>

          <div className="mt-1 flex gap-3">
            <Button variant="primary" fullWidth>
              Save and Enable
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsSlackModalOpen(false)}
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
      {/* End Slack Integration Modal */}
      <Modal
        title={
          <span className="text-[16px] font-[500] text-white">
            Add Webhook Integration
          </span>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={430}
        centered
        closable={false}
        styles={{
          content: {
            backgroundColor: "#141414",
            borderRadius: 12,
            boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
            border: "1px solid #262626",
          },
          header: {
            backgroundColor: "#141414",
            borderBottom: "1px solid #1F1F24",
            paddingBottom: "12px",
          },
          body: { backgroundColor: "#141414" },
          footer: { backgroundColor: "#141414" },
        }}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full rounded-md border border-[#262626] bg-[#1E2025] px-3 py-2 text-white placeholder-[#6b6b6b] outline-none"
              placeholder=""
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">
              Shortform Description <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full rounded-md border border-[#262626] bg-[#1E2025] px-3 py-2 text-white placeholder-[#6b6b6b] outline-none"
              placeholder=""
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">
              Webhook URL <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full rounded-md border border-[#262626] bg-[#1E2025] px-3 py-2 text-white placeholder-[#6b6b6b] outline-none"
              placeholder=""
              value={form.url}
              onChange={e => setForm({ ...form, url: e.target.value })}
            />
            <span className="text-[12px] text-[#646e87]">
              Must be HTTPS only
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[13px] text-[#f5f5f5]">Method</label>
              <Select
                className="w-full"
                rootClassName="dark-select"
                popupClassName="bg-[#1A1A1A]"
                dropdownStyle={{
                  backgroundColor: "#1E2025",
                  border: "1px solid #262626",
                }}
                value={form.method}
                onChange={v => setForm({ ...form, method: v })}
                options={[
                  { value: "POST", label: "POST" },
                  { value: "PUT", label: "PUT" },
                  { value: "PATCH", label: "PATCH" },
                ]}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[13px] text-[#f5f5f5]">
                Alert Severity
              </label>
              <Select
                className="w-full"
                rootClassName="dark-select"
                dropdownStyle={{
                  backgroundColor: "#1E2025",
                  border: "1px solid #262626",
                }}
                value={form.alertSeverityInline}
                onChange={v => setForm({ ...form, alertSeverityInline: v })}
                options={[
                  { value: "All Alerts", label: "All Alerts" },
                  { value: "High Only", label: "High Only" },
                  { value: "Medium and High", label: "Medium and High" },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[13px] text-[#f5f5f5]">Alert Severity</label>
            <Select
              className="w-full"
              rootClassName="dark-select"
              dropdownStyle={{
                backgroundColor: "#1E2025",
                border: "1px solid #262626",
              }}
              value={form.alertSeverity}
              onChange={v => setForm({ ...form, alertSeverity: v })}
              options={[
                { value: "All Alerts", label: "All Alerts" },
                { value: "High Only", label: "High Only" },
                { value: "Medium and High", label: "Medium and High" },
              ]}
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="text-[13px] text-[#f5f5f5]">Signing Secret</label>
            <button
              type="button"
              onClick={() => setSigningSecretEnabled(!signingSecretEnabled)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                signingSecretEnabled ? "bg-[#8A2BE2]" : "bg-[#262626]"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  signingSecretEnabled ? "translate-x-4" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="flex gap-3">
            <input
              disabled={!signingSecretEnabled}
              className="flex-1 rounded-md border border-[#262626] bg-[#1E2025] px-3 py-2 text-white placeholder-[#6b6b6b] outline-none disabled:opacity-60"
              value={signingSecret}
              onChange={e => setSigningSecret(e.target.value)}
            />
            <Button
              type="button"
              onClick={() =>
                setSigningSecret(
                  `wh_secret_${Math.random().toString(36).slice(2, 10)}`
                )
              }
              variant="primary"
            >
              Regenerate
            </Button>
          </div>

          <div className="mt-1 flex gap-3">
            <Button variant="primary" onClick={handleAddWebhook} fullWidth>
              Save and Enable
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default Page
