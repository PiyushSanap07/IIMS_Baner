'use client';

import { usePathname } from 'next/navigation';
import HomePage from './pages/home';
import AboutPage from './pages/about';
import TeamPage from './pages/team';
import ContactPage from './pages/contact';
import FacilitiesPage from './pages/facilities';
import GalleryPage from './pages/gallery';
import UnitsPage from './pages/units';

import EmergencyServicePage from './pages/units/emergency-service';
import DiagnosticPathologyLabPage from './pages/units/diagnostic-pathology-lab';
import PhysiotherapyDepartmentPage from './pages/units/physiotherapy-department';
import Pharmacy24x7Page from './pages/units/pharmacy-24x7';
import SurgeryDepartmentPage from './pages/units/surgery-department';
import MedicineDepartmentPage from './pages/units/medicine-department';

import DiagnosticsPage from './pages/facilities/diagnostics';
import PathologyHistopathologyPage from './pages/facilities/pathology-histopathology';
import RadiologyPage from './pages/facilities/radiology';
import TelemedicinePage from './pages/facilities/telemedicine';
import CssdPage from './pages/facilities/cssd';
import AmbulanceServicesPage from './pages/facilities/ambulance-services';
import BiomedicalDepartmentPage from './pages/facilities/biomedical-department';
import PharmacyPage from './pages/facilities/pharmacy';
import CafeteriaPage from './pages/facilities/cafeteria';
import LibraryTeachingRoomsPage from './pages/facilities/library-teaching-rooms';

const pageMap = {
  home: HomePage,
  about: AboutPage,
  team: TeamPage,
  contact: ContactPage,
  facilities: FacilitiesPage,
  gallery: GalleryPage,
  units: UnitsPage,

  'units/emergency-service': EmergencyServicePage,
  'units/diagnostic-pathology-lab': DiagnosticPathologyLabPage,
  'units/physiotherapy-department': PhysiotherapyDepartmentPage,
  'units/pharmacy-24x7': Pharmacy24x7Page,
  'units/surgery-department': SurgeryDepartmentPage,
  'units/medicine-department': MedicineDepartmentPage,

  'facilities/diagnostics': DiagnosticsPage,
  'facilities/pathology-histopathology': PathologyHistopathologyPage,
  'facilities/radiology': RadiologyPage,
  'facilities/telemedicine': TelemedicinePage,
  'facilities/cssd': CssdPage,
  'facilities/ambulance-services': AmbulanceServicesPage,
  'facilities/biomedical-department': BiomedicalDepartmentPage,
  'facilities/pharmacy': PharmacyPage,
  'facilities/cafeteria': CafeteriaPage,
  'facilities/library-teaching-rooms': LibraryTeachingRoomsPage,
};

function resolveView(pathname) {
  const clean = (pathname || '/').replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return 'home';
  return pageMap[clean] ? clean : 'home';
}

export default function Page() {
  const pathname = usePathname();
  const view = resolveView(pathname);
  const ActiveComponent = pageMap[view] || HomePage;
  return <ActiveComponent />;
}