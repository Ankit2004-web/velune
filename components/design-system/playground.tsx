"use client";

import { useState } from "react";
import { AudioBar } from "@/components/ui/audio-bar";
import { Button } from "@/components/ui/button";
import { Dropzone } from "@/components/ui/dropzone";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { PasscodeInput } from "@/components/ui/passcode-input";
import { Select } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Toggle } from "@/components/ui/toggle";
import { useToast } from "@/components/ui/toast";

export function DesignSystemPlayground() {
  const { push } = useToast();
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolume] = useState(40);
  const [open, setOpen] = useState(false);
  const [passcode, setPasscode] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => push("Draft saved", "success")}>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="rose">Rose</Button>
        <Button loading>Loading</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Recipient name" placeholder="Aanya" hint="Shown on the reveal scene." />
        <Select
          label="Relationship"
          options={[
            { value: "partner", label: "Partner" },
            { value: "friend", label: "Friend" },
            { value: "family", label: "Family" },
          ]}
        />
        <Toggle label="Passcode gate" checked={enabled} onChange={setEnabled} />
        <Slider label="SFX level" value={volume} onChange={setVolume} />
      </div>
      <PasscodeInput value={passcode} onChange={setPasscode} />
      <Dropzone />
      <AudioBar />
      <Button variant="danger" onClick={() => setOpen(true)}>
        Open confirm modal
      </Button>
      <Modal
        open={open}
        title="Discard changes?"
        confirmLabel="Discard"
        destructive
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      >
        Token playground only. The live studio autosaves structured JSON.
      </Modal>
    </div>
  );
}
