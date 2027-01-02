import ElectricalCalibrationService, { serviceMetadata } from '@/components/sections/ElectricalCalibrationService';
export const metadata = serviceMetadata('voltmeter-calibration');
export default function Page(){ return <ElectricalCalibrationService slug="voltmeter-calibration" />; }
