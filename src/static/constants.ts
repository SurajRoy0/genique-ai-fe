import {
  AwardIcon,
  CircleDotDashedIcon,
  DollarSignIcon,
  Image,
  Images,
  Layers,
  Settings,
  SquareTerminal,
} from "lucide-react";

export const dashboardNavOptions = [
    {
      title: "Dashboard",
      url: "/account/dashboard",
      icon: SquareTerminal,
      isActive: true,
    },
    {
      title: "Generate Image",
      url: "/account/generate-image",
      icon: Image,
    },
    {
      title: "Models",
      url: "/account/models",
      icon: Layers,
    },
    {
      title: "Gallery",
      url: "/account/gallery",
      icon: Images,
    },
    {
      title: "Billing",
      url: "/account/billing",
      icon: DollarSignIcon,
    },
    // {
    //   title: "Rewards",
    //   url: "/account/rewards",
    //   icon: AwardIcon,
    // },
    {
      title: "Settings",
      url: "/account/settings",
      icon: Settings,
    },
  ]