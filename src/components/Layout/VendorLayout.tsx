import { ReactNode } from 'react';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';

interface VendorLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export const VendorLayout = ({ children, title, description, actions }: VendorLayoutProps) => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <VendorSidebar />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-6 md:mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {title}
              </h1>
              {description && (
                <p className="text-sm md:text-base text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
            
            {actions && (
              <div className="flex gap-2">
                {actions}
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};
