import ElectricalCalibrationService, { serviceMetadata } from '@/components/sections/ElectricalCalibrationService';
export const metadata = serviceMetadata('multimeter-calibration');
export default function Page(){ return <ElectricalCalibrationService slug="multimeter-calibration" />; }
