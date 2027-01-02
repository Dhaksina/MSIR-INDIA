import ElectricalCalibrationService, { serviceMetadata } from '@/components/sections/ElectricalCalibrationService';
export const metadata = serviceMetadata('ammeter-calibration');
export default function Page(){ return <ElectricalCalibrationService slug="ammeter-calibration" />; }
