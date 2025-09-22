import AdminDashboard from '../component/AdminDashboard';
import SectionHeader from '../component/SectionHeader';

export default function Dashboard(){
    return(<section>
        <SectionHeader sectionHeaderText = "Dashboard" />
        <AdminDashboard />
    </section>)
}