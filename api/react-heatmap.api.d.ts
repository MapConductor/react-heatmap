import { HeatmapOverlayState, HeatmapGradient, HeatmapPointState } from '@mapconductor/js-heatmap';
export { COLOR_TRANSPARENT, HeatmapCameraController, HeatmapDefaults, HeatmapGradient, HeatmapGradientStop, HeatmapOverlayState, HeatmapPointData, HeatmapPointFingerPrint, HeatmapPointState, HeatmapTileRenderer, colorAlpha, colorArgb, colorBlue, colorGreen, colorRed, colorRgb, createHeatmapPoint } from '@mapconductor/js-heatmap';
import React from 'react';
import { GeoPointInterface } from '@mapconductor/js-sdk-core';

interface HeatmapOverlayStateProps {
    state: HeatmapOverlayState;
    radiusPx?: never;
    opacity?: never;
    gradient?: never;
    maxIntensity?: never;
    weightProvider?: never;
}
interface HeatmapOverlayParamsProps {
    state?: never;
    radiusPx?: number;
    opacity?: number;
    gradient?: HeatmapGradient;
    maxIntensity?: number | null;
    weightProvider?: (state: HeatmapPointState) => number;
}
type HeatmapOverlayProps = (HeatmapOverlayStateProps | HeatmapOverlayParamsProps) & {
    /** Provide points directly instead of (or in addition to) child HeatmapPoint components. */
    points?: HeatmapPointState[];
    tileSize?: number;
    trackPointUpdates?: boolean;
    disableTileServerCache?: boolean;
    children?: React.ReactNode;
};
declare function HeatmapOverlay(props: HeatmapOverlayProps): React.ReactElement | null;
interface HeatmapPointStateProps {
    state: HeatmapPointState;
    position?: never;
}
interface HeatmapPointPositionProps {
    state?: never;
    position: GeoPointInterface;
    weight?: number;
    id?: string | null;
}
type HeatmapPointProps = HeatmapPointStateProps | HeatmapPointPositionProps;
declare function HeatmapPoint(props: HeatmapPointStateProps): null;
declare function HeatmapPoint(props: HeatmapPointPositionProps): React.ReactElement | null;
interface HeatmapPointsProps {
    states: HeatmapPointState[];
}
declare function HeatmapPoints({ states }: HeatmapPointsProps): null;

export { HeatmapOverlay, HeatmapPoint, HeatmapPoints };
export type { HeatmapOverlayProps, HeatmapPointProps };
