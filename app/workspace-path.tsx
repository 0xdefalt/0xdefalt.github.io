"use client";

import { Switch } from "@carbon/icons-react";
import { Button } from "@carbon/react";
import { useState } from "react";

const windowsPath = "E:\\Projects\\";
const linuxPath = "~/Projects/";

export function WorkspacePath({ showLinux, showWindows }: { showLinux: string; showWindows: string }) {
  const [linux, setLinux] = useState(false);
  const path = linux ? linuxPath : windowsPath;
  const action = linux ? showWindows : showLinux;

  return (
    <div className="hero__path">
      <Button
        aria-label={`${path} · ${action}`}
        kind="ghost"
        onClick={() => setLinux((current) => !current)}
        renderIcon={Switch}
        size="md"
      >
        <code>{path}</code>
      </Button>
    </div>
  );
}
