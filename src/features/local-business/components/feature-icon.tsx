import type { ComponentType, SVGProps } from "react";
import {
  BotIcon,
  CalendarIcon,
  ClockIcon,
  GraduationIcon,
  MapPinIcon,
  MessageIcon,
  ReceiptIcon,
  SearchIcon,
  SmartphoneIcon,
  SparklesIcon,
  TrendingUpIcon,
  ZapIcon,
} from "@/components/shared/icons";
import type { IconName } from "../types";

const icons: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  message: MessageIcon,
  clock: ClockIcon,
  search: SearchIcon,
  zap: ZapIcon,
  bot: BotIcon,
  map: MapPinIcon,
  receipt: ReceiptIcon,
  graduation: GraduationIcon,
  sparkles: SparklesIcon,
  trending: TrendingUpIcon,
  smartphone: SmartphoneIcon,
  calendar: CalendarIcon,
};

/** Ícone por nome, para que o conteúdo editorial escolha o ícone sem importar componentes. */
export function FeatureIcon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const Icon = icons[name];
  return <Icon {...props} />;
}
