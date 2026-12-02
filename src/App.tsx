import { BookAppointment } from './pages/BookAppointment/BookAppointment';
import { Home } from './pages/Home/Home';
import { MemberDetail } from './pages/MemberDetail/MemberDetail';

/** Example picker: `?page=member-detail` / `?page=appointments`; anything else shows the landing page. */
const page = new URLSearchParams(window.location.search).get('page');

const goHome = () => window.location.assign(window.location.pathname);

export function App() {
  if (page === 'appointments') return <BookAppointment onBack={goHome} />;

  if (page === 'member-detail') {
    return (
      <MemberDetail
        memberName="Emily Thomson"
        onBack={goHome}
        onOpenSection={(id) => console.info('Open section', id)}
        onRemove={() => console.info('Remove family member')}
        onSavePatientDetails={(values) => console.info('Save patient details', values)}
      />
    );
  }

  return <Home />;
}
