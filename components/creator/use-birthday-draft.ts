"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, type BirthdayDto } from "@/lib/api-client";
import { createDefaultConfig } from "@/lib/default-config";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export function useBirthdayDraft(initialId?: string) {
  const [birthday, setBirthday] = useState<BirthdayDto | null>(null);
  const [config, setConfig] = useState<BirthdayConfig>(createDefaultConfig());
  const [history, setHistory] = useState<BirthdayConfig[]>([]);
  const [future, setFuture] = useState<BirthdayConfig[]>([]);
  const [saveState, setSaveState] = useState("Not saved yet");
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const current = initialId
          ? (await api.getBirthday(initialId)).birthday
          : (await api.createBirthday()).birthday;
        if (cancelled) return;
        setBirthday(current);
        setConfig(current.configuration);
        if (!initialId) {
          const url = new URL(window.location.href);
          url.searchParams.delete("new");
          url.searchParams.set("id", current.id);
          window.history.replaceState({}, "", url);
        }
      } catch (loadError) {
        if (!cancelled) setError(loadError instanceof Error ? loadError.message : "Could not start draft");
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [initialId]);

  const persist = useCallback(
    (next: BirthdayConfig, id: string) => {
      if (timer.current) window.clearTimeout(timer.current);
      setSaveState("Saving…");
      timer.current = window.setTimeout(() => {
        void api
          .saveBirthday(id, next)
          .then((result) => {
            setBirthday(result.birthday);
            setSaveState("Saved");
          })
          .catch((saveError: unknown) => {
            setSaveState(saveError instanceof Error ? saveError.message : "Save failed");
          });
      }, 700);
    },
    [],
  );

  const update = useCallback(
    (updater: (current: BirthdayConfig) => BirthdayConfig, snapshot = true) => {
      setConfig((current) => {
        const next = updater(current);
        if (snapshot) {
          setHistory((items) => [...items.slice(-20), current]);
          setFuture([]);
        }
        if (birthday) persist(next, birthday.id);
        return next;
      });
    },
    [birthday, persist],
  );

  const undo = useCallback(() => {
    setHistory((items) => {
      const previous = items[items.length - 1];
      if (!previous) return items;
      setConfig((current) => {
        setFuture((nextItems) => [current, ...nextItems]);
        if (birthday) persist(previous, birthday.id);
        return previous;
      });
      return items.slice(0, -1);
    });
  }, [birthday, persist]);

  const redo = useCallback(() => {
    setFuture((items) => {
      const next = items[0];
      if (!next) return items;
      setConfig((current) => {
        setHistory((historyItems) => [...historyItems, current]);
        if (birthday) persist(next, birthday.id);
        return next;
      });
      return items.slice(1);
    });
  }, [birthday, persist]);

  const replaceBirthday = useCallback((next: BirthdayDto) => {
    setBirthday(next);
  }, []);

  return {
    birthday,
    config,
    update,
    undo,
    redo,
    canUndo: history.length > 0,
    canRedo: future.length > 0,
    saveState,
    error,
    replaceBirthday,
  };
}
