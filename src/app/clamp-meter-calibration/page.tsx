import ElectricalCalibrationService, { serviceMetadata } from '@/components/sections/ElectricalCalibrationService';
export const metadata = serviceMetadata('clamp-meter-calibration');
export default function Page(){ return <ElectricalCalibrationService slug="clamp-meter-calibration" />; }
