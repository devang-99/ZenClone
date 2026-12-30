import React from "react";

export type ThemeColor = "cyan" | "blue" | "purple" | "green";

export interface TechItem {
  name: string;
  iconSvg: React.ReactNode;
}

export interface ServiceTab {
  id: number;
  num: string;
  title: string;
  theme: ThemeColor;
  description: string;
  techs: TechItem[];
}
