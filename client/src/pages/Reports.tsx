import DashboardLayout from "../components/layout/DashboardLayout";
import { FileText, Download, Filter } from "lucide-react";

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-1">System Reports</h1>
            <p className="text-muted-foreground text-sm">Generated maintenance and detection summaries</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
            <Filter className="h-4 w-4" /> Filter
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Weekly Summary - Q{i} 2026</h3>
                <p className="text-xs text-muted-foreground">Generated on March {i * 7}, 2026</p>
              </div>
              <button className="mt-2 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-muted hover:bg-muted/80 text-sm font-medium transition-colors">
                <Download className="h-4 w-4" /> Download PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}