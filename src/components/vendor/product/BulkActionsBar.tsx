import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Trash2, ToggleLeft, Tag, Download } from 'lucide-react';

interface BulkActionsBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkAction: (action: string) => void;
}

export default function BulkActionsBar({ selectedCount, onClearSelection, onBulkAction }: BulkActionsBarProps) {
  return (
    <Card className="bg-blue-50 border-blue-200">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="font-semibold">{selectedCount} selected</div>
              <Button
                size="sm"
                variant="ghost"
                onClick={onClearSelection}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="h-6 w-px bg-blue-300" />

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onBulkAction('activate')}
              >
                <ToggleLeft className="h-4 w-4 mr-1" />
                Activate All
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => onBulkAction('deactivate')}
              >
                <ToggleLeft className="h-4 w-4 mr-1" />
                Deactivate All
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => onBulkAction('update_category')}
              >
                <Tag className="h-4 w-4 mr-1" />
                Update Category
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => onBulkAction('export')}
              >
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>

              <Button
                size="sm"
                variant="destructive"
                onClick={() => onBulkAction('delete')}
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Delete All
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
