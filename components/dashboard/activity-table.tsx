import { activity } from "@/data/mock";
import { Card } from "@/components/ui/card";

export function ActivityTable() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Recent Activity</h2>
      <p className="mb-4 text-sm text-muted">Operational events from the workspace</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="text-xs uppercase text-muted">
            <tr className="border-b border-border">
              <th className="py-3 font-semibold">Event</th>
              <th className="py-3 font-semibold">Owner</th>
              <th className="py-3 font-semibold">Time</th>
            </tr>
          </thead>
          <tbody>
            {activity.map((item) => (
              <tr key={`${item.event}-${item.time}`} className="border-b border-border last:border-0">
                <td className="py-3 font-medium">{item.event}</td>
                <td className="py-3 text-muted">{item.user}</td>
                <td className="py-3 text-muted">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
