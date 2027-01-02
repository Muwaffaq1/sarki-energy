// Phosphor icons, the design system's only icon set. Import icons from here, never from the package, so every one gets
// the right weight: Fill for things (a pump, a truck, a phone), Bold for symbols (arrows, ticks, menu, search), whose
// Fill versions turn into solid blocks.
import type { IconProps, IconWeight } from "@phosphor-icons/react";
import {
  ArrowLeft as ArrowLeftBase,
  ArrowRight as ArrowRightBase,
  BatteryCharging as BatteryChargingBase,
  Bed as BedBase,
  Briefcase as BriefcaseBase,
  BuildingOffice as BuildingOfficeBase,
  CaretDown as CaretDownBase,
  CaretRight as CaretRightBase,
  ChargingStation as ChargingStationBase,
  ChartLineUp as ChartLineUpBase,
  ChatCircle as ChatCircleBase,
  Check as CheckBase,
  CheckCircle as CheckCircleBase,
  DeviceMobile as DeviceMobileBase,
  DropHalf as DropHalfBase,
  EnvelopeSimple as EnvelopeSimpleBase,
  Factory as FactoryBase,
  Fan as FanBase,
  FirstAidKit as FirstAidKitBase,
  Flame as FlameBase,
  GasCan as GasCanBase,
  GasPump as GasPumpBase,
  Gauge as GaugeBase,
  GraduationCap as GraduationCapBase,
  HardHat as HardHatBase,
  House as HouseBase,
  Lamp as LampBase,
  Lightbulb as LightbulbBase,
  Lightning as LightningBase,
  List as ListBase,
  MagnifyingGlass as MagnifyingGlassBase,
  MapPin as MapPinBase,
  Minus as MinusBase,
  Moon as MoonBase,
  Paperclip as PaperclipBase,
  Pause as PauseBase,
  Phone as PhoneBase,
  Plant as PlantBase,
  Play as PlayBase,
  Plug as PlugBase,
  Plus as PlusBase,
  Receipt as ReceiptBase,
  RoadHorizon as RoadHorizonBase,
  ShieldCheck as ShieldCheckBase,
  ShoppingCart as ShoppingCartBase,
  Snowflake as SnowflakeBase,
  SolarPanel as SolarPanelBase,
  Storefront as StorefrontBase,
  Sun as SunBase,
  Trash as TrashBase,
  Truck as TruckBase,
  User as UserBase,
  UsersThree as UsersThreeBase,
  Warehouse as WarehouseBase,
  WhatsappLogo as WhatsappLogoBase,
  Wrench as WrenchBase,
  X as XBase,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";

function weighted(Base: ComponentType<IconProps>, weight: IconWeight) {
  return function WeightedIcon(props: Omit<IconProps, "weight" | "ref">) {
    return <Base weight={weight} {...props} />;
  };
}

// The PURE marks let the build drop icons a page doesn't use.
export const BatteryCharging = /*#__PURE__*/ weighted(BatteryChargingBase, "fill");
export const Bed = /*#__PURE__*/ weighted(BedBase, "fill");
export const Briefcase = /*#__PURE__*/ weighted(BriefcaseBase, "fill");
export const BuildingOffice = /*#__PURE__*/ weighted(BuildingOfficeBase, "fill");
export const ChargingStation = /*#__PURE__*/ weighted(ChargingStationBase, "fill");
export const ChartLineUp = /*#__PURE__*/ weighted(ChartLineUpBase, "fill");
export const ChatCircle = /*#__PURE__*/ weighted(ChatCircleBase, "fill");
export const CheckCircle = /*#__PURE__*/ weighted(CheckCircleBase, "fill");
export const DeviceMobile = /*#__PURE__*/ weighted(DeviceMobileBase, "fill");
export const DropHalf = /*#__PURE__*/ weighted(DropHalfBase, "fill");
export const EnvelopeSimple = /*#__PURE__*/ weighted(EnvelopeSimpleBase, "fill");
export const Factory = /*#__PURE__*/ weighted(FactoryBase, "fill");
export const Fan = /*#__PURE__*/ weighted(FanBase, "fill");
export const FirstAidKit = /*#__PURE__*/ weighted(FirstAidKitBase, "fill");
export const Flame = /*#__PURE__*/ weighted(FlameBase, "fill");
export const GasCan = /*#__PURE__*/ weighted(GasCanBase, "fill");
export const GasPump = /*#__PURE__*/ weighted(GasPumpBase, "fill");
export const Gauge = /*#__PURE__*/ weighted(GaugeBase, "fill");
export const GraduationCap = /*#__PURE__*/ weighted(GraduationCapBase, "fill");
export const HardHat = /*#__PURE__*/ weighted(HardHatBase, "fill");
export const House = /*#__PURE__*/ weighted(HouseBase, "fill");
export const Lamp = /*#__PURE__*/ weighted(LampBase, "fill");
export const Lightbulb = /*#__PURE__*/ weighted(LightbulbBase, "fill");
export const Lightning = /*#__PURE__*/ weighted(LightningBase, "fill");
export const MapPin = /*#__PURE__*/ weighted(MapPinBase, "fill");
export const Pause = /*#__PURE__*/ weighted(PauseBase, "fill");
export const Phone = /*#__PURE__*/ weighted(PhoneBase, "fill");
export const Plant = /*#__PURE__*/ weighted(PlantBase, "fill");
export const Play = /*#__PURE__*/ weighted(PlayBase, "fill");
export const Plug = /*#__PURE__*/ weighted(PlugBase, "fill");
export const Receipt = /*#__PURE__*/ weighted(ReceiptBase, "fill");
export const RoadHorizon = /*#__PURE__*/ weighted(RoadHorizonBase, "fill");
export const ShieldCheck = /*#__PURE__*/ weighted(ShieldCheckBase, "fill");
export const ShoppingCart = /*#__PURE__*/ weighted(ShoppingCartBase, "fill");
export const SolarPanel = /*#__PURE__*/ weighted(SolarPanelBase, "fill");
export const Storefront = /*#__PURE__*/ weighted(StorefrontBase, "fill");
export const Sun = /*#__PURE__*/ weighted(SunBase, "fill");
export const Trash = /*#__PURE__*/ weighted(TrashBase, "fill");
export const Truck = /*#__PURE__*/ weighted(TruckBase, "fill");
export const User = /*#__PURE__*/ weighted(UserBase, "fill");
export const UsersThree = /*#__PURE__*/ weighted(UsersThreeBase, "fill");
export const Warehouse = /*#__PURE__*/ weighted(WarehouseBase, "fill");
export const WhatsappLogo = /*#__PURE__*/ weighted(WhatsappLogoBase, "fill");
export const Wrench = /*#__PURE__*/ weighted(WrenchBase, "fill");

export const ArrowLeft = /*#__PURE__*/ weighted(ArrowLeftBase, "bold");
export const ArrowRight = /*#__PURE__*/ weighted(ArrowRightBase, "bold");
export const CaretDown = /*#__PURE__*/ weighted(CaretDownBase, "bold");
export const CaretRight = /*#__PURE__*/ weighted(CaretRightBase, "bold");
export const Check = /*#__PURE__*/ weighted(CheckBase, "bold");
export const List = /*#__PURE__*/ weighted(ListBase, "bold");
export const MagnifyingGlass = /*#__PURE__*/ weighted(MagnifyingGlassBase, "bold");
export const Minus = /*#__PURE__*/ weighted(MinusBase, "bold");
export const Moon = /*#__PURE__*/ weighted(MoonBase, "fill");
export const Paperclip = /*#__PURE__*/ weighted(PaperclipBase, "bold");
export const Plus = /*#__PURE__*/ weighted(PlusBase, "bold");
export const Snowflake = /*#__PURE__*/ weighted(SnowflakeBase, "bold");
export const X = /*#__PURE__*/ weighted(XBase, "bold");
