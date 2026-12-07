import { useEffect, useState } from 'react';
import type { Report } from './types';
import { buildDemoData } from './demoData';

const STORAGE_KEY = 'campusfix_reports_v1';

/**
 * Loads reports from LocalStorage. Falls back to an empty array if
 * nothing is stored or the data is corrupted.
 */
function loadReports(): Report[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((r): r is Report => !!r && typeof r === 'object' && 'id' in r);
  } catch (err) {
    console.error('Could not read saved reports:', err);
    return [];
  }
}

/**
 * Central report store: a single list in React state, mirrored to
 * LocalStorage on every change. Seeds demo data on first visit.
 */
export function useReports() {
  const [reports, setReports] = useState<Report[]>(() => {
    const stored = loadReports();
    return stored.length > 0 ? stored : seedDemoData();
  });

  // Persist whenever the list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  }, [reports]);

  const addReport = (report: Report) => setReports((prev) => [...prev, report]);

  const updateStatus = (id: string, status: Report['status']) =>
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));

  const resetDemoData = () => setReports(seedDemoData());

  return { reports, addReport, updateStatus, resetDemoData };
}

function seedDemoData(): Report[] {
  const demo = buildDemoData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
  return demo;
}

/** Creates the next unique issue ID, e.g. CF-2025-009. */
export function generateIssueId(existing: Report[]): string {
  const year = new Date().getFullYear();
  const prefix = 'CF-' + year + '-';
  let max = 0;
  for (const r of existing) {
    if (typeof r.id === 'string' && r.id.startsWith(prefix)) {
      const num = parseInt(r.id.slice(prefix.length), 10);
      if (!isNaN(num) && num > max) max = num;
    }
  }
  return prefix + String(max + 1).padStart(3, '0');
}
