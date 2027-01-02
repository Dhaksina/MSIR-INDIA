import SpecialScopeService, { specialMetadata } from '@/components/sections/SpecialScopeService';
export const metadata = specialMetadata('accelerometer-calibration');
export default function Page(){ return <SpecialScopeService slug="accelerometer-calibration" />; }
