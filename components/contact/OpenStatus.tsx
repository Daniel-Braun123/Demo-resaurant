"use client";
import { useEffect, useState } from "react";
import { openingStatus } from "@/lib/hours";
export function OpenStatus() { const [status,setStatus] = useState<{open:boolean;label:string}|null>(null); useEffect(() => setStatus(openingStatus(new Date())), []); if (!status) return <span className="status-pill skeleton">Status wird geprüft</span>; return <span className="status-pill" data-open={status.open}><i />{status.label}</span>; }
