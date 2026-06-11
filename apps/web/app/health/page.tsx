"use client";
import { trpc } from "@/trpc/trpc";
import React from "react";

export default function Healthpage() {
  const healthQuery = trpc.health.useQuery();
  console.log(healthQuery);
  return <p>This is the health route</p>;
}
