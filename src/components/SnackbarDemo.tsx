import React from 'react';
import { Button } from '@/components/ui/button';
import { useSnackbar, snackbarExamples } from '@/components/ui/snackbar';

const SnackbarDemo = () => {
  const { showSnackbar } = useSnackbar();

  const handleShowExample = (exampleKey: keyof typeof snackbarExamples, variant: 'light' | 'dark' = 'dark') => {
    const example = snackbarExamples[exampleKey](variant);
    showSnackbar(example);
  };

  return (
    <div className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Notification Toasts Demo
          </h2>
          <p className="text-lg text-gray-600">
            Try out the different snackbar notification styles based on the Figma mockup
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Light Theme Examples */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Light Theme</h3>
            <div className="space-y-3">
              <Button 
                onClick={() => handleShowExample('subscribed', 'light')}
                variant="outline"
                className="w-full justify-start"
              >
                Subscription Toast (with Undo)
              </Button>
              
              <Button 
                onClick={() => handleShowExample('issueCreated', 'light')}
                variant="outline"
                className="w-full justify-start"
              >
                Issue Created (with Copy Icon)
              </Button>
              
              <Button 
                onClick={() => handleShowExample('scheduledMessage', 'light')}
                variant="outline"
                className="w-full justify-start"
              >
                Scheduled Message (with See All)
              </Button>
              
              <Button 
                onClick={() => handleShowExample('jobsCompleted', 'light')}
                variant="outline"
                className="w-full justify-start"
              >
                Jobs Completed (Long Text)
              </Button>
            </div>
          </div>

          {/* Dark Theme Examples */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-white">Dark Theme</h3>
            <div className="space-y-3">
              <Button 
                onClick={() => handleShowExample('subscribed', 'dark')}
                variant="secondary"
                className="w-full justify-start"
              >
                Subscription Toast (with Undo)
              </Button>
              
              <Button 
                onClick={() => handleShowExample('issueCreated', 'dark')}
                variant="secondary"
                className="w-full justify-start"
              >
                Issue Created (with Copy Icon)
              </Button>
              
              <Button 
                onClick={() => handleShowExample('scheduledMessage', 'dark')}
                variant="secondary"
                className="w-full justify-start"
              >
                Scheduled Message (with See All)
              </Button>
              
              <Button 
                onClick={() => handleShowExample('jobsCompleted', 'dark')}
                variant="secondary"
                className="w-full justify-start"
              >
                Jobs Completed (Long Text)
              </Button>
            </div>
          </div>
        </div>

        {/* Custom Examples */}
        <div className="max-w-2xl mx-auto mt-8">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Custom Examples</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button 
                onClick={() => showSnackbar({
                  variant: 'dark',
                  message: 'Custom success message!',
                  action: {
                    label: 'View',
                    onClick: () => console.log('Custom action clicked')
                  }
                })}
                className="w-full"
              >
                Custom Dark Toast
              </Button>
              
              <Button 
                onClick={() => showSnackbar({
                  variant: 'light',
                  message: 'File uploaded successfully',
                  icon: 'copy'
                })}
                variant="outline"
                className="w-full"
              >
                Custom Light Toast
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnackbarDemo;