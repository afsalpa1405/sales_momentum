'use client';

import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';
import { processCrmData } from '@/app/actions';
import { MOCK_GOALS } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Upload, Loader2, CheckCircle } from 'lucide-react';

export function CrmImporter() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please select a CSV file to upload.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
        const salesActivityData = e.target?.result as string;
        
        // In a real app, you would fetch goals for the relevant week from your DB.
        // Here we use the mock data as a JSON string.
        const weeklyGoals = JSON.stringify(MOCK_GOALS);
        
        const response = await processCrmData({ salesActivityData, weeklyGoals });

        setIsLoading(false);
        if (response.success) {
            toast({
                title: 'Success!',
                description: 'CRM data processed and goals updated.',
            });
            setResult(JSON.stringify(JSON.parse(response.data!), null, 2));
        } else {
            toast({
                title: 'Error',
                description: response.error,
                variant: 'destructive',
            });
        }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="grid w-full max-w-sm items-center gap-2">
        <Label htmlFor="csv-upload">Upload Sales Activity (CSV)</Label>
        <div className="flex w-full max-w-sm items-center space-x-2">
          <Input id="csv-upload" type="file" accept=".csv" onChange={handleFileChange} />
          <Button onClick={handleSubmit} disabled={isLoading || !file}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Upload className="mr-2 h-4 w-4" />
            )}
            Process
          </Button>
        </div>
        <p className='text-xs text-muted-foreground'>CSV should contain 'Rep Name', 'Activity Type', 'Date' columns.</p>
      </div>

      {result && (
        <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertTitle>Processing Complete</AlertTitle>
            <AlertDescription>
                <p>The following updated goal data was returned by the AI. In a real app, this would be used to update the database.</p>
                <pre className="mt-2 w-full rounded-md bg-muted p-4 overflow-auto max-h-60 text-xs">
                    <code>{result}</code>
                </pre>
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
