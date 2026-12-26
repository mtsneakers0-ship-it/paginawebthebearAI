"use client";

import { useEffect } from "react";
import { guardarVideo } from "@/lib/video";

export function OrigenVideo() {
  useEffect(guardarVideo, []);
  return null;
}
