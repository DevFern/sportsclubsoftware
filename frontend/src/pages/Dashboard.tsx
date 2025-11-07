import { useAuthStore } from '../stores/authStore';
import {
  CalendarIcon,
  UserGroupIcon,
  EnvelopeIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/react/24/outline';

const stats = [
  { name: 'Upcoming Events', value: '12', icon: CalendarIcon, color: 'bg-blue-500' },
  { name: 'My Teams', value: '3', icon: UserGroupIcon, color: 'bg-green-500' },
  { name: 'Unread Messages', value: '5', icon: EnvelopeIcon, color: 'bg-yellow-500' },
  { name: 'Registrations', value: '2', icon: ClipboardDocumentListIcon, color: 'bg-purple-500' },
];

export default function Dashboard() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's what's happening with your sports activities today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`${stat.color} rounded-lg p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-900">Practice Session</p>
                <p className="text-sm text-gray-500">Tomorrow at 4:00 PM</p>
              </div>
              <span className="badge-primary">Practice</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-900">Home Game vs Warriors</p>
                <p className="text-sm text-gray-500">Saturday at 2:00 PM</p>
              </div>
              <span className="badge-success">Game</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-gray-900">Team Meeting</p>
                <p className="text-sm text-gray-500">Next Monday at 6:00 PM</p>
              </div>
              <span className="badge-gray">Meeting</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Messages</h2>
          <div className="space-y-3">
            <div className="flex items-start py-3 border-b">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-gray-300" />
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">Coach Johnson</p>
                <p className="text-sm text-gray-500">Don't forget to bring your equipment...</p>
                <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start py-3 border-b">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-gray-300" />
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">Team Admin</p>
                <p className="text-sm text-gray-500">New schedule posted for next month</p>
                <p className="text-xs text-gray-400 mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
