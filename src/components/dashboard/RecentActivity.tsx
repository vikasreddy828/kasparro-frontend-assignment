import { Card } from "@/components/ui/card";
// Assuming you have a Badge component or use the inline one I gave you earlier. 
// If you don't have a separate Badge component, you can keep the simple span or move the Badge definition here.

export function RecentActivity() {
  return (
    <Card className="p-0 overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b dark:border-slate-700">
            <tr>
              <th className="px-6 py-4 whitespace-nowrap">Module</th>
              <th className="px-6 py-4 whitespace-nowrap">Status</th>
              <th className="px-6 py-4 whitespace-nowrap">Impact</th>
              <th className="px-6 py-4 text-right whitespace-nowrap">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-slate-800">
            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="px-6 py-4 font-medium dark:text-slate-200">Content Gaps Analysis</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-900">Critical</span></td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">High</td>
              <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-500">2 mins ago</td>
            </tr>
            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="px-6 py-4 font-medium dark:text-slate-200">AI Visibility Check</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-900">Warning</span></td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Medium</td>
              <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-500">1 hour ago</td>
            </tr>
            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="px-6 py-4 font-medium dark:text-slate-200">Trust Signals</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-900">Healthy</span></td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Low</td>
              <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-500">5 hours ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
}