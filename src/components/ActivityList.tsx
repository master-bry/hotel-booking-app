import { Activity } from '@/app/page';

interface ActivityListProps {
  activities: Activity[];
}

const ActivityList: React.FC<ActivityListProps> = ({ activities }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {activities.map(activity => (
        <div key={activity.id} className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold">{activity.name}</h3>
          <p className="text-gray-600">Date: {activity.date}</p>
          <p className="text-gray-600">{activity.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;