import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, Building2, Phone, Upload, CreditCard, Store, CheckCircle, ArrowLeft, ArrowRight, FileText, MapPin, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

const VendorSignup = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    description: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setApplicationSubmitted(true);
      toast.success('Application submitted!');
    }, 2000);
  };

  if (applicationSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="max-w-2xl">
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-20 h-20 text-success mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-3">Application Submitted!</h2>
            <p className="text-muted-foreground mb-6">We'll review your application and get back to you soon.</p>
            <Button variant="gradient" onClick={() => navigate('/')}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardContent className="p-6">
            <h1 className="text-3xl font-bold mb-4">Become a Vendor</h1>
            <Progress value={(currentStep / 5) * 100} className="mb-6" />
            
            {currentStep === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Business Information</h2>
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input value={formData.businessName} onChange={(e) => handleChange('businessName', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Business Type</Label>
                  <Select value={formData.businessType} onValueChange={(v) => handleChange('businessType', v)}>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="llc">LLC</SelectItem>
                      <SelectItem value="corp">Corporation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-6">
              {currentStep > 1 && <Button onClick={handleBack}><ArrowLeft className="w-4 h-4 mr-2" />Back</Button>}
              {currentStep < 5 ? (
                <Button onClick={handleNext} className="ml-auto">Next<ArrowRight className="w-4 h-4 ml-2" /></Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isLoading} className="ml-auto">{isLoading ? 'Submitting...' : 'Submit'}</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorSignup;
