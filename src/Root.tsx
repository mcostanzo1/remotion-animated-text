import "./index.css";
import { Composition } from "remotion";
import { FragtiumAd } from "./fragtium-ad/FragtiumAd";
import {
  FragtiumAdHorizontal,
  type FragtiumHorizontalProps,
} from "./fragtium-ad-horizontal/FragtiumAdHorizontal";
import { FeatureMenuQrEn } from "./fragtium-feature-menu-qr/FeatureMenuQrEn";
import { FeatureMenuQrEs } from "./fragtium-feature-menu-qr/FeatureMenuQrEs";
import { FeatureMenuQrFr } from "./fragtium-feature-menu-qr/FeatureMenuQrFr";
import { FeatureMenuQrIt } from "./fragtium-feature-menu-qr/FeatureMenuQrIt";
import {
  MENU_QR_AD_DURATION_FRAMES,
  MENU_QR_AD_FPS,
} from "./fragtium-feature-menu-qr/menu-qr-timeline";
import { AD_DURATION_FRAMES, AD_FPS } from "./fragtium-ad/narration";
import {
  AD_DURATION_FRAMES as AD_DURATION_HORIZONTAL,
  AD_FPS as AD_FPS_HORIZONTAL,
} from "./fragtium-ad-horizontal/horizontal-timeline";
import {
  RestoHeroHorizontalEn,
  RestoHeroHorizontalEs,
  RestoHeroHorizontalFr,
  RestoHeroHorizontalIt,
  RestoHeroVerticalEn,
  RestoHeroVerticalEs,
  RestoHeroVerticalFr,
  RestoHeroVerticalIt,
} from "./fragtium-resto-hero/RestoHeroByLocale";
import {
  RESTO_HERO_DURATION_FRAMES,
  RESTO_HERO_FPS,
} from "./fragtium-resto-hero/timeline";

const horizontalDefaultEs: FragtiumHorizontalProps = { locale: "es" };
const horizontalDefaultEn: FragtiumHorizontalProps = { locale: "en" };
const horizontalDefaultIt: FragtiumHorizontalProps = { locale: "it" };
const horizontalDefaultFr: FragtiumHorizontalProps = { locale: "fr" };

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FragtiumVerticalAd"
        component={FragtiumAd}
        durationInFrames={AD_DURATION_FRAMES}
        fps={AD_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="FragtiumHorizontalEs"
        component={FragtiumAdHorizontal}
        defaultProps={horizontalDefaultEs}
        durationInFrames={AD_DURATION_HORIZONTAL}
        fps={AD_FPS_HORIZONTAL}
        width={1920}
        height={1080}
      />
      <Composition
        id="FragtiumHorizontalEn"
        component={FragtiumAdHorizontal}
        defaultProps={horizontalDefaultEn}
        durationInFrames={AD_DURATION_HORIZONTAL}
        fps={AD_FPS_HORIZONTAL}
        width={1920}
        height={1080}
      />
      <Composition
        id="FragtiumHorizontalIt"
        component={FragtiumAdHorizontal}
        defaultProps={horizontalDefaultIt}
        durationInFrames={AD_DURATION_HORIZONTAL}
        fps={AD_FPS_HORIZONTAL}
        width={1920}
        height={1080}
      />
      <Composition
        id="FragtiumHorizontalFr"
        component={FragtiumAdHorizontal}
        defaultProps={horizontalDefaultFr}
        durationInFrames={AD_DURATION_HORIZONTAL}
        fps={AD_FPS_HORIZONTAL}
        width={1920}
        height={1080}
      />
      <Composition
        id="FeatureMenuQrEs"
        component={FeatureMenuQrEs}
        durationInFrames={MENU_QR_AD_DURATION_FRAMES}
        fps={MENU_QR_AD_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="FeatureMenuQrEn"
        component={FeatureMenuQrEn}
        durationInFrames={MENU_QR_AD_DURATION_FRAMES}
        fps={MENU_QR_AD_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="FeatureMenuQrFr"
        component={FeatureMenuQrFr}
        durationInFrames={MENU_QR_AD_DURATION_FRAMES}
        fps={MENU_QR_AD_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="FeatureMenuQrIt"
        component={FeatureMenuQrIt}
        durationInFrames={MENU_QR_AD_DURATION_FRAMES}
        fps={MENU_QR_AD_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RestoHeroHorizontalEs"
        component={RestoHeroHorizontalEs}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RestoHeroHorizontalEn"
        component={RestoHeroHorizontalEn}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RestoHeroHorizontalFr"
        component={RestoHeroHorizontalFr}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RestoHeroHorizontalIt"
        component={RestoHeroHorizontalIt}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RestoHeroVerticalEs"
        component={RestoHeroVerticalEs}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RestoHeroVerticalEn"
        component={RestoHeroVerticalEn}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RestoHeroVerticalFr"
        component={RestoHeroVerticalFr}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RestoHeroVerticalIt"
        component={RestoHeroVerticalIt}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1080}
        height={1920}
      />
      {/* Alias legacy */}
      <Composition
        id="RestoHeroHorizontal"
        component={RestoHeroHorizontalEs}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="RestoHeroVertical"
        component={RestoHeroVerticalEs}
        durationInFrames={RESTO_HERO_DURATION_FRAMES}
        fps={RESTO_HERO_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
